import { canStartCheckout } from "#lib/billing/can-start-checkout.ts"
import { APP_URL } from "$app/env/private"

import { resolvedBillingPlans } from "./plans.ts"
import { stripeClient } from "./stripe-client.ts"
import { reconcileStripeCustomer } from "./stripe-customer.ts"
import { readUserBilling } from "./user-billing.ts"

const billingSettingsPath = "/settings/billing"

export async function createCheckoutSessionUrl(
	userId: string,
	email: string,
	priceId: string,
): Promise<string> {
	const allowed = resolvedBillingPlans().some((plan) => plan.priceId === priceId)
	if (!allowed) throw new Error("Unknown price")

	await reconcileStripeCustomer(userId)
	const existing = await readUserBilling(userId)
	if (!canStartCheckout(existing?.subscriptionStatus)) {
		throw new Error("Subscription exists")
	}

	const stripe = stripeClient()
	const customerId = existing?.stripeCustomerId ?? undefined

	const session = await stripe.checkout.sessions.create({
		mode: "subscription",
		line_items: [{ price: priceId, quantity: 1 }],
		success_url: `${APP_URL}${billingSettingsPath}?checkout=success`,
		cancel_url: `${APP_URL}${billingSettingsPath}?checkout=canceled`,
		client_reference_id: userId,
		metadata: { userId },
		subscription_data: {
			metadata: { userId },
		},
		...(customerId
			? { customer: customerId }
			: {
					customer_email: email,
				}),
	})

	if (!session.url) throw new Error("Checkout session URL missing")
	return session.url
}
