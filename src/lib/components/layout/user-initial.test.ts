import { describe, expect, it } from "vitest"

import { userInitial } from "./user-initial.ts"

describe("userInitial", () => {
	it("uses the first letter of the name", () => {
		expect(userInitial("ada Lovelace", "x@example.com")).toBe("A")
	})

	it("falls back to the email when the name is blank", () => {
		expect(userInitial("  ", "bob@example.com")).toBe("B")
	})

	it("returns a placeholder when both are blank", () => {
		expect(userInitial("", "")).toBe("?")
	})
})
