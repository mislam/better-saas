import { describe, expect, it } from "vitest"

import { tooManyAttemptsMessage } from "./messages.ts"
import {
	type AuthRateLimitAction,
	authRateLimitBuckets,
	authRateLimitFailure,
	googleSignInNoticeBuckets,
	readClientAddress,
	unverifiedSignInEmailBuckets,
} from "./rate-limit.ts"

const actions: AuthRateLimitAction[] = [
	"sign-in",
	"sign-up",
	"verification-resend",
	"password-reset",
]

describe("authRateLimitBuckets", () => {
	it("uses a different key for each action", () => {
		const keys = actions.flatMap((action) =>
			authRateLimitBuckets({
				action,
				email: "ada@example.com",
				clientAddress: "203.0.113.10",
			}).map((bucket) => bucket.key),
		)
		expect(new Set(keys).size).toBe(keys.length)
	})

	it("uses the auth windows", () => {
		expect(
			authRateLimitBuckets({
				action: "sign-in",
				email: "ada@example.com",
				clientAddress: "203.0.113.10",
			}),
		).toEqual([
			{ key: "auth:sign-in:email:ada@example.com", windowMs: 600_000, max: 5 },
			{ key: "auth:sign-in:client:203.0.113.10", windowMs: 600_000, max: 40 },
		])
		expect(
			authRateLimitBuckets({
				action: "sign-up",
				email: "ada@example.com",
				clientAddress: "203.0.113.10",
			}),
		).toEqual([
			{ key: "auth:sign-up:email:ada@example.com", windowMs: 3_600_000, max: 5 },
			{ key: "auth:sign-up:client:203.0.113.10", windowMs: 3_600_000, max: 20 },
		])
		for (const action of ["verification-resend", "password-reset"] as const) {
			expect(
				authRateLimitBuckets({
					action,
					email: "ada@example.com",
					clientAddress: "203.0.113.10",
				}),
			).toEqual([
				{ key: `auth:${action}:email:ada@example.com`, windowMs: 3_600_000, max: 3 },
				{ key: `auth:${action}:client:203.0.113.10`, windowMs: 3_600_000, max: 10 },
			])
		}
	})

	it("shares an email key for the same address and omits a blank client", () => {
		const emailKey = {
			key: "auth:sign-in:email:ada@example.com",
			windowMs: 600_000,
			max: 5,
		}
		expect(
			authRateLimitBuckets({
				action: "sign-in",
				email: "Ada@Example.com",
				clientAddress: null,
			}),
		).toEqual([emailKey])
		expect(
			authRateLimitBuckets({
				action: "sign-in",
				email: "ada@example.com",
				clientAddress: "  ",
			}),
		).toEqual([emailKey])
	})

	it("keeps an email that contains a colon distinct from that string as a client", () => {
		const weird = "a:b@example.com"
		const emailKey = authRateLimitBuckets({
			action: "sign-in",
			email: weird,
			clientAddress: null,
		})[0]?.key
		const clientKey = authRateLimitBuckets({
			action: "sign-in",
			email: "other@example.com",
			clientAddress: weird,
		})[1]?.key
		expect(emailKey).toBe("auth:sign-in:email:a:b@example.com")
		expect(clientKey).toBe("auth:sign-in:client:a:b@example.com")
		expect(emailKey).not.toBe(clientKey)
	})

	it("does not share a client key across addresses", () => {
		const first = authRateLimitBuckets({
			action: "sign-in",
			email: "ada@example.com",
			clientAddress: "203.0.113.1",
		})
		const second = authRateLimitBuckets({
			action: "sign-in",
			email: "ada@example.com",
			clientAddress: "203.0.113.2",
		})
		expect(first[0]?.key).toBe(second[0]?.key)
		expect(first[1]?.key).not.toBe(second[1]?.key)
	})
})

describe("unverifiedSignInEmailBuckets", () => {
	it("allows one verification email per address per hour", () => {
		expect(unverifiedSignInEmailBuckets("Ada@Example.com")).toEqual([
			{
				key: "auth:unverified-sign-in:email:ada@example.com",
				windowMs: 3_600_000,
				max: 1,
			},
		])
	})
})

describe("googleSignInNoticeBuckets", () => {
	it("allows one email per address per day and ignores the client", () => {
		expect(googleSignInNoticeBuckets("ada@example.com")).toEqual([
			{
				key: "auth:google-sign-in-notice:email:ada@example.com",
				windowMs: 86_400_000,
				max: 1,
			},
		])
	})
})

describe("readClientAddress", () => {
	it("returns a trimmed address", () => {
		expect(readClientAddress(() => " 203.0.113.5 ")).toBe("203.0.113.5")
	})

	it("returns null when the reader throws or is blank", () => {
		expect(
			readClientAddress(() => {
				throw new Error("no address")
			}),
		).toBeNull()
		expect(readClientAddress(() => "   ")).toBeNull()
	})
})

describe("authRateLimitFailure", () => {
	const email = "ada@example.com"

	it("keeps sign-in and sign-up on the password step", () => {
		expect(authRateLimitFailure("sign-in", email)).toEqual({
			message: tooManyAttemptsMessage,
			email,
			continued: true,
		})
		expect(authRateLimitFailure("sign-up", email)).toEqual({
			message: tooManyAttemptsMessage,
			email,
			continued: true,
		})
	})

	it("uses the resend field and does not look like success", () => {
		expect(authRateLimitFailure("verification-resend", email)).toEqual({
			resendMessage: tooManyAttemptsMessage,
		})
	})

	it("uses the reset message and does not look like success", () => {
		expect(authRateLimitFailure("password-reset", email)).toEqual({
			message: tooManyAttemptsMessage,
		})
	})

	it("does not include the email in the message", () => {
		expect(tooManyAttemptsMessage).not.toContain(email)
	})
})
