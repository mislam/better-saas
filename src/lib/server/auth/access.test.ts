import { isHttpError, isRedirect, type RequestEvent } from "@sveltejs/kit"
import { describe, expect, it } from "vitest"

import { onboardingFields } from "#lib/app.ts"

import { homePath, isPlatformAdmin, requireAdmin } from "./access.ts"

const shippedSource = onboardingFields.flatMap((field) =>
	field.type === "list" ? [field.values[0]] : [],
)[0]

function requestEvent(user?: { role: string }): RequestEvent {
	return { locals: { user } } as RequestEvent
}

describe("homePath", () => {
	it("sends platform admins to /admin and customers through onboarding", () => {
		expect(homePath({ role: "admin", profile: {} })).toBe("/admin")
		expect(homePath({ role: "admin" })).toBe("/admin")
		expect(homePath({ role: "user", profile: {} })).toBe("/onboarding")
		expect(homePath({ profile: {} })).toBe("/onboarding")
		expect(homePath({ role: "user", profile: { name: "Ada" } })).toBe("/onboarding")
		expect(homePath({ role: "user", profile: { name: "Ada", source: shippedSource } })).toBe(
			"/dashboard",
		)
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
