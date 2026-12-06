import { describe, expect, it } from "vitest"

import { authEmailIssue, isValidAuthEmail } from "./auth-email.ts"

describe("authEmailIssue", () => {
	it("rejects addresses without a valid domain", () => {
		expect(authEmailIssue("john@example")).toBe("Enter a valid email address.")
		expect(isValidAuthEmail("john@example")).toBe(false)
	})

	it("accepts a normal address", () => {
		expect(authEmailIssue("ada@example.com")).toBeNull()
		expect(isValidAuthEmail("ada@example.com")).toBe(true)
	})
})
