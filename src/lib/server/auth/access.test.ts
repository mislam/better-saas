import { isHttpError, isRedirect, type RequestEvent } from "@sveltejs/kit"
import { describe, expect, it } from "vitest"

import { homePath, isPlatformAdmin, requireAdmin } from "./access.ts"

function requestEvent(user?: { role: string }): RequestEvent {
	return { locals: { user } } as RequestEvent
}

describe("homePath", () => {
	it("sends platform admins to /admin and customers to /dashboard", () => {
		expect(homePath({ role: "admin" })).toBe("/admin")
		expect(homePath({ role: "user" })).toBe("/dashboard")
		expect(homePath({})).toBe("/dashboard")
		expect(isPlatformAdmin({ role: "admin" })).toBe(true)
		expect(isPlatformAdmin({ role: "user" })).toBe(false)
	})
})

describe("requireAdmin", () => {
	it("returns the signed-in platform admin", () => {
		const user = { role: "admin" }
		expect(requireAdmin(requestEvent(user))).toBe(user)
	})

	it("returns 404 when nobody is signed in", () => {
		try {
			requireAdmin(requestEvent())
			expect.fail("expected a 404")
		} catch (caught) {
			expect(isRedirect(caught)).toBe(false)
			expect(isHttpError(caught, 404)).toBe(true)
		}
	})

	it("returns 404 when the signed-in user is not an admin", () => {
		try {
			requireAdmin(requestEvent({ role: "user" }))
			expect.fail("expected a 404")
		} catch (caught) {
			expect(isRedirect(caught)).toBe(false)
			expect(isHttpError(caught, 404)).toBe(true)
		}
	})
})
