import { describe, expect, it } from "vitest"

import { normalizeAuthEmail } from "./normalize-auth-email.ts"

describe("normalizeAuthEmail", () => {
	it("trims and lowercases the address", () => {
		expect(normalizeAuthEmail("  Ada@Example.COM ")).toBe("ada@example.com")
	})
})
