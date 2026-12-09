import { beforeEach, describe, expect, it, vi } from "vitest"

const stripeEnv = vi.hoisted(() => ({
	STRIPE_SECRET_KEY: undefined as string | undefined,
	STRIPE_PRICE_PRO: undefined as string | undefined,
}))

vi.mock("$app/env/private", () => stripeEnv)

import { isBillingEnabled } from "./config.ts"

describe("isBillingEnabled", () => {
	beforeEach(() => {
		stripeEnv.STRIPE_SECRET_KEY = undefined
		stripeEnv.STRIPE_PRICE_PRO = undefined
	})

	it("is false when Stripe is unconfigured", () => {
		expect(isBillingEnabled()).toBe(false)
	})

	it("is false when only the secret key is set", () => {
		stripeEnv.STRIPE_SECRET_KEY = "sk_test_x"
		expect(isBillingEnabled()).toBe(false)
	})

	it("is true when the secret key and at least one price id are set", () => {
		stripeEnv.STRIPE_SECRET_KEY = "sk_test_x"
		stripeEnv.STRIPE_PRICE_PRO = "price_test_pro"
		expect(isBillingEnabled()).toBe(true)
	})
})
