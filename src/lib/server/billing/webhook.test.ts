import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
	constructEvent: vi.fn(),
	upsertStripeCustomer: vi.fn(),
	upsertSubscriptionState: vi.fn(),
	findUserIdByStripeCustomer: vi.fn(),
}))

vi.mock("$app/env/private", () => ({
	STRIPE_SECRET_KEY: "sk_test_x",
	STRIPE_WEBHOOK_SECRET: "whsec_test",
	STRIPE_PRICE_PRO: "price_test_pro",
}))

vi.mock("./stripe-client.ts", () => ({
	stripeClient: () => ({
		webhooks: { constructEvent: mocks.constructEvent },
	}),
}))

vi.mock("./user-billing.ts", () => ({
	upsertStripeCustomer: mocks.upsertStripeCustomer,
	upsertSubscriptionState: mocks.upsertSubscriptionState,
	findUserIdByStripeCustomer: mocks.findUserIdByStripeCustomer,
}))

import { handleStripeWebhook } from "./webhook.ts"

describe("handleStripeWebhook", () => {
	beforeEach(() => {
		mocks.constructEvent.mockReset()
		mocks.upsertStripeCustomer.mockReset()
		mocks.upsertSubscriptionState.mockReset()
		mocks.findUserIdByStripeCustomer.mockReset()
	})

	it("rejects a bad signature", async () => {
		mocks.constructEvent.mockImplementation(() => {
			throw new Error("bad sig")
		})

		const result = await handleStripeWebhook("{}", "sig_test")
		expect(result).toEqual({ ok: false, status: 400 })
	})

	it("updates subscription status from a subscription event", async () => {
		mocks.findUserIdByStripeCustomer.mockResolvedValue("user-1")
		mocks.constructEvent.mockReturnValue({
			type: "customer.subscription.updated",
			data: {
				object: {
					customer: "cus_123",
					status: "active",
					cancel_at_period_end: false,
					cancel_at: null,
					ended_at: null,
					metadata: {},
					items: {
						data: [{ price: { id: "price_test_pro" }, current_period_end: 1_735_689_600 }],
					},
				},
			},
		})

		const result = await handleStripeWebhook("{}", "sig_test")
		expect(result).toEqual({ ok: true })
		expect(mocks.upsertSubscriptionState).toHaveBeenCalledWith("user-1", {
			stripeCustomerId: "cus_123",
			subscriptionStatus: "active",
			stripePriceId: "price_test_pro",
			currentPeriodEnd: new Date(1_735_689_600 * 1000),
			cancelAtPeriodEnd: false,
			endedAt: null,
		})
	})
})
