import { describe, expect, it } from "vitest"

import { isImpersonatedSession } from "./impersonation.ts"

describe("isImpersonatedSession", () => {
	it("is false without a session", () => {
		expect(isImpersonatedSession(undefined)).toBe(false)
	})

	it("is true when impersonatedBy is set", () => {
		const session = { id: "s1", impersonatedBy: "admin-1" } as unknown as NonNullable<
			Parameters<typeof isImpersonatedSession>[0]
		>
		expect(isImpersonatedSession(session)).toBe(true)
	})
})
