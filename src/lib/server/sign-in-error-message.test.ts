import { APIError } from "better-auth/api"
import { describe, expect, it } from "vitest"

import { invalidCredentialsMessage, signInErrorMessage } from "./sign-in-error-message.ts"

describe("signInErrorMessage", () => {
	it("replaces Better Auth invalid credential copy", () => {
		const error = new APIError(401, {
			message: "Invalid email or password",
			code: "INVALID_EMAIL_OR_PASSWORD",
		})
		expect(signInErrorMessage(error, "Sign-in failed")).toBe(invalidCredentialsMessage)
	})

	it("keeps other API errors", () => {
		const error = new APIError(400, { message: "Bad request", code: "BAD_REQUEST" })
		expect(signInErrorMessage(error, "Sign-in failed")).toBe("Bad request")
	})
})
