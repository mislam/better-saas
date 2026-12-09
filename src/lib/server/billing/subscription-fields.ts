import type Stripe from "stripe"

export function subscriptionPeriodEnd(subscription: Stripe.Subscription): Date | null {
	const unix =
		typeof subscription.cancel_at === "number"
			? subscription.cancel_at
			: subscription.items.data[0]?.current_period_end
	if (typeof unix !== "number") return null
	return new Date(unix * 1000)
}

export function subscriptionEndedAt(subscription: Stripe.Subscription): Date | null {
	if (typeof subscription.ended_at !== "number") return null
	return new Date(subscription.ended_at * 1000)
}

/** Stripe may set `cancel_at` without `cancel_at_period_end` on newer API versions. */
export function subscriptionScheduledToCancel(subscription: Stripe.Subscription): boolean {
	if (subscription.cancel_at_period_end) return true
	return typeof subscription.cancel_at === "number" && subscription.status !== "canceled"
}
