import { describe, expect, it } from "vitest"

import {
	unverifiedSignInMessage,
	verifyEmailAlreadySentMessage,
	verifyEmailBeforeSignInMessage,
} from "./messages.ts"

describe("unverifiedSignInMessage", () => {
	it("says another link was sent only when this attempt sent one", () => {
		expect(unverifiedSignInMessage(true)).toBe(verifyEmailBeforeSignInMessage)
		expect(unverifiedSignInMessage(false)).toBe(verifyEmailAlreadySentMessage)
		expect(verifyEmailAlreadySentMessage).not.toContain("another link")
	})
})
