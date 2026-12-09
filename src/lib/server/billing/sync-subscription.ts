import { stripeClient } from "./stripe-client.ts"
import { reconcileStripeCustomer } from "./stripe-customer.ts"
import {
	emptySubscriptionState,
	pickSubscriptionForBilling,
	subscriptionStateFromStripe,
} from "./subscription-state.ts"
import { readUserBilling, upsertSubscriptionState } from "./user-billing.ts"

export async function syncBillingSubscriptionFromStripe(userId: string): Promise<void> {
	await reconcileStripeCustomer(userId)
	const row = await readUserBilling(userId)
	const customerId = row?.stripeCustomerId
	if (!customerId) return

	const { data } = await stripeClient().subscriptions.list({
		customer: customerId,
		status: "all",
		limit: 10,
	})
	const subscription = pickSubscriptionForBilling(data)
	if (!subscription) {
		await upsertSubscriptionState(userId, emptySubscriptionState(customerId))
		return
	}

	await upsertSubscriptionState(userId, subscriptionStateFromStripe(subscription, customerId))
}
