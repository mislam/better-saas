import { describe, expect, it } from "vitest"

import { subscriptionScheduleMessage } from "./subscription-schedule-message.ts"

const periodEnd = "2027-01-01T12:00:00.000Z"

describe("subscriptionScheduleMessage", () => {
	it("describes auto-renew for an active subscription", () => {
		expect(
			subscriptionScheduleMessage({
				subscriptionStatus: "active",
				currentPeriodEnd: periodEnd,
				cancelAtPeriodEnd: false,
				endedAt: null,
			}),
		).toMatch(/auto-renew on January 1, 2027/)
	})

	it("describes scheduled cancellation while still active (cancel_at_period_end)", () => {
		expect(
			subscriptionScheduleMessage({
				subscriptionStatus: "active",
				currentPeriodEnd: periodEnd,
				cancelAtPeriodEnd: true,
				endedAt: null,
			}),
		).toMatch(/ends on January 1, 2027\. It will not renew\./)
	})

	it("describes scheduled cancellation when only cancel_at is set", () => {
		expect(
			subscriptionScheduleMessage({
				subscriptionStatus: "active",
				currentPeriodEnd: periodEnd,
				cancelAtPeriodEnd: true,
				endedAt: null,
			}),
		).toMatch(/ends on January 1, 2027\. It will not renew\./)
	})

	it("describes a ended subscription", () => {
		expect(
			subscriptionScheduleMessage({
				subscriptionStatus: "canceled",
				currentPeriodEnd: periodEnd,
				cancelAtPeriodEnd: false,
				endedAt: periodEnd,
			}),
		).toMatch(/ended on January 1, 2027\./)
	})

	it("does not guess an end date without ended_at", () => {
		expect(
			subscriptionScheduleMessage({
				subscriptionStatus: "canceled",
				currentPeriodEnd: periodEnd,
				cancelAtPeriodEnd: false,
				endedAt: null,
			}),
		).toBe("Your subscription has ended.")
	})
})
