import { describe, expect, it } from "vitest"

import { passwordRuleMessage } from "#lib/auth/password.ts"

describe("settings security validation", () => {
	it("rejects a weak new password before change", () => {
		expect(passwordRuleMessage("short")).toBe(
			"Password must contain at least 8 characters, upper and lowercase letters, and a number (0-9).",
		)
		expect(passwordRuleMessage("short")).not.toBeNull()
	})
})
