import { describe, expect, it } from "vitest"

import { homePath, isPlatformAdmin } from "./access.ts"

describe("homePath", () => {
	it("sends platform admins to /admin and customers to /dashboard", () => {
		expect(homePath({ role: "admin" })).toBe("/admin")
		expect(homePath({ role: "user" })).toBe("/dashboard")
		expect(homePath({})).toBe("/dashboard")
		expect(isPlatformAdmin({ role: "admin" })).toBe(true)
		expect(isPlatformAdmin({ role: "user" })).toBe(false)
	})
})
