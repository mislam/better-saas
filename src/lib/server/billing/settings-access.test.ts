import { beforeEach, describe, expect, it, vi } from "vitest"

const stripeEnv = vi.hoisted(() => ({
	STRIPE_SECRET_KEY: undefined as string | undefined,
	STRIPE_PRICE_PRO: undefined as string | undefined,
}))

vi.mock("$app/env/private", () => stripeEnv)

import { canOpenBillingSettings } from "./settings-access.ts"

describe("canOpenBillingSettings", () => {
	beforeEach(() => {
		stripeEnv.STRIPE_SECRET_KEY = "sk_test_x"
		stripeEnv.STRIPE_PRICE_PRO = "price_test_pro"
	})

	it("is false when Stripe is unconfigured", () => {
		stripeEnv.STRIPE_SECRET_KEY = undefined
		expect(canOpenBillingSettings({ role: "user" }, undefined)).toBe(false)
	})

	it("is false for a platform admin who is not impersonating", () => {
		expect(canOpenBillingSettings({ role: "admin" }, undefined)).toBe(false)
	})

	it("is true for a customer", () => {
		expect(canOpenBillingSettings({ role: "user" }, undefined)).toBe(true)
	})

	it("is true while impersonating, including when the viewed user is an admin", () => {
		const session = { impersonatedBy: "admin-1" } as unknown as Parameters<
			typeof canOpenBillingSettings
		>[1]
		expect(canOpenBillingSettings({ role: "user" }, session)).toBe(true)
		expect(canOpenBillingSettings({ role: "admin" }, session)).toBe(true)
	})
})
