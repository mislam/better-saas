import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
	list: vi.fn(),
	reconcileStripeCustomer: vi.fn(),
	readUserBilling: vi.fn(),
	upsertSubscriptionState: vi.fn(),
}))

vi.mock("./stripe-client.ts", () => ({
	stripeClient: () => ({
		subscriptions: { list: mocks.list },
	}),
}))

vi.mock("./stripe-customer.ts", () => ({
	reconcileStripeCustomer: mocks.reconcileStripeCustomer,
}))

vi.mock("./user-billing.ts", async (importOriginal) => {
	const actual = await importOriginal<typeof import("./user-billing.ts")>()
	return {
		...actual,
		readUserBilling: mocks.readUserBilling,
		upsertSubscriptionState: mocks.upsertSubscriptionState,
	}
})

import { syncBillingSubscriptionFromStripe } from "./sync-subscription.ts"

describe("syncBillingSubscriptionFromStripe", () => {
	beforeEach(() => {
		mocks.reconcileStripeCustomer.mockReset()
		mocks.readUserBilling.mockReset()
		mocks.list.mockReset()
		mocks.upsertSubscriptionState.mockReset()
	})

	it("clears stored subscription when Stripe returns no subscriptions", async () => {
		mocks.readUserBilling.mockResolvedValue({ stripeCustomerId: "cus_123" })
		mocks.list.mockResolvedValue({ data: [] })

		await syncBillingSubscriptionFromStripe("user-1")

		expect(mocks.upsertSubscriptionState).toHaveBeenCalledWith("user-1", {
			stripeCustomerId: "cus_123",
			subscriptionStatus: null,
			stripePriceId: null,
			currentPeriodEnd: null,
			cancelAtPeriodEnd: false,
			endedAt: null,
		})
	})
})
