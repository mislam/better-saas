import { describe, expect, it } from "vitest"

import { subscriptionPeriodEnd, subscriptionScheduledToCancel } from "./subscription-fields.ts"

describe("subscriptionScheduledToCancel", () => {
	it("is true when cancel_at is set on an active subscription", () => {
		expect(
			subscriptionScheduledToCancel({
				status: "active",
				cancel_at_period_end: false,
				cancel_at: 1_799_473_157,
				items: { data: [] },
			} as unknown as Parameters<typeof subscriptionScheduledToCancel>[0]),
		).toBe(true)
	})

	it("is false when the subscription is already canceled", () => {
		expect(
			subscriptionScheduledToCancel({
				status: "canceled",
				cancel_at_period_end: false,
				cancel_at: null,
				items: { data: [] },
			} as unknown as Parameters<typeof subscriptionScheduledToCancel>[0]),
		).toBe(false)
	})
})

describe("subscriptionPeriodEnd", () => {
	it("prefers cancel_at over the item period end", () => {
		const end = subscriptionPeriodEnd({
			cancel_at: 1_700_000_000,
			items: { data: [{ current_period_end: 1_800_000_000 }] },
		} as Parameters<typeof subscriptionPeriodEnd>[0])
		expect(end?.getTime()).toBe(1_700_000_000 * 1000)
	})
})
