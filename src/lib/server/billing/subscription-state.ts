import type Stripe from "stripe"

import {
	subscriptionEndedAt,
	subscriptionPeriodEnd,
	subscriptionScheduledToCancel,
} from "./subscription-fields.ts"
import { emptyStoredSubscriptionFields, type SubscriptionState } from "./user-billing.ts"

function subscriptionPriceId(subscription: Stripe.Subscription): string | null {
	return subscription.items.data[0]?.price?.id ?? null
}

export function subscriptionStateFromStripe(
	subscription: Stripe.Subscription,
	stripeCustomerId: string,
): SubscriptionState {
	return {
		stripeCustomerId,
		subscriptionStatus: subscription.status,
		stripePriceId: subscriptionPriceId(subscription),
		currentPeriodEnd: subscriptionPeriodEnd(subscription),
		cancelAtPeriodEnd: subscriptionScheduledToCancel(subscription),
		endedAt: subscriptionEndedAt(subscription),
	}
}

export function emptySubscriptionState(stripeCustomerId: string): SubscriptionState {
	return {
		stripeCustomerId,
		...emptyStoredSubscriptionFields(),
	}
}

export function pickSubscriptionForBilling(
	subscriptions: Stripe.Subscription[],
): Stripe.Subscription | null {
	if (subscriptions.length === 0) return null
	const active = subscriptions.find((sub) => sub.status === "active")
	if (active) return active
	const trialing = subscriptions.find((sub) => sub.status === "trialing")
	if (trialing) return trialing
	return subscriptions[0]
}
