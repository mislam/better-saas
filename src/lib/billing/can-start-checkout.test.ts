import { describe, expect, it } from "vitest"

import { canStartCheckout } from "./can-start-checkout.ts"

describe("canStartCheckout", () => {
	it("allows checkout when there is no stored status", () => {
		expect(canStartCheckout(null)).toBe(true)
		expect(canStartCheckout(undefined)).toBe(true)
	})

	it("allows checkout after terminal Stripe statuses", () => {
		expect(canStartCheckout("canceled")).toBe(true)
		expect(canStartCheckout("incomplete_expired")).toBe(true)
	})

	it("blocks checkout while a subscription object is still open", () => {
		for (const status of [
			"active",
			"trialing",
			"past_due",
			"unpaid",
			"incomplete",
			"paused",
		] as const) {
			expect(canStartCheckout(status)).toBe(false)
		}
	})
})
