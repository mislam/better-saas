import { APP_URL } from "$app/env/private"

import { stripeClient } from "./stripe-client.ts"
import { reconcileStripeCustomer } from "./stripe-customer.ts"
import { readUserBilling } from "./user-billing.ts"

export async function createPortalSessionUrl(userId: string): Promise<string> {
	await reconcileStripeCustomer(userId)
	const billing = await readUserBilling(userId)
	const customerId = billing?.stripeCustomerId
	if (!customerId) {
		throw new Error("No Stripe customer")
	}

	const stripe = stripeClient()
	const session = await stripe.billingPortal.sessions.create({
		customer: customerId,
		return_url: `${APP_URL}/settings/billing`,
	})
	return session.url
}
