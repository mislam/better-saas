import { APIError } from "better-auth/api"
import { describe, expect, it } from "vitest"

import { existingEmailSignUpOutcome } from "./signup-existing-email.ts"

describe("existingEmailSignUpOutcome", () => {
	it("maps unverified sign-in to verify-first", () => {
		const error = new APIError(403, { message: "Email not verified" })
		expect(existingEmailSignUpOutcome(error)).toEqual({ kind: "verify-first" })
	})

	it("maps wrong password to check-inbox", () => {
		const error = new APIError(401, { message: "Invalid email or password" })
		expect(existingEmailSignUpOutcome(error)).toEqual({ kind: "check-inbox" })
	})

	it("maps unexpected API errors to failed", () => {
		const error = new APIError(500, { message: "Unexpected error" })
		expect(existingEmailSignUpOutcome(error)).toEqual({ kind: "failed" })
	})

	it("maps unknown errors to failed", () => {
		expect(existingEmailSignUpOutcome(new Error("network"))).toEqual({ kind: "failed" })
	})
})
