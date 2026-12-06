import { describe, expect, it } from "vitest"

import { nameFromEmail } from "./name-from-email.ts"

describe("nameFromEmail", () => {
	it("uses the local part of the address", () => {
		expect(nameFromEmail("ada@example.com")).toBe("ada")
	})

	it("falls back to the full address when there is no @", () => {
		expect(nameFromEmail("nodomain")).toBe("nodomain")
	})
})
