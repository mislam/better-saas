import { describe, expect, it } from "vitest"

import { shouldSendSignupVerificationResend } from "./signup-resend.ts"

describe("shouldSendSignupVerificationResend", () => {
	it("returns false when no user exists", () => {
		expect(shouldSendSignupVerificationResend(null)).toBe(false)
	})

	it("returns false when email is already verified", () => {
		expect(shouldSendSignupVerificationResend({ emailVerified: true })).toBe(false)
	})

	it("returns true only for unverified accounts", () => {
		expect(shouldSendSignupVerificationResend({ emailVerified: false })).toBe(true)
	})
})
