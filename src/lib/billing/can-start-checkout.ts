/**
 * Stripe subscription statuses that no longer represent an ongoing subscription object.
 * @see https://docs.stripe.com/api/subscriptions/object#subscription_object-status
 */
const TERMINAL_SUBSCRIPTION_STATUSES = ["canceled", "incomplete_expired"] as const

/** Whether hosted Checkout may create a new subscription for this stored status (one sub per user). */
export function canStartCheckout(subscriptionStatus: string | null | undefined): boolean {
	if (!subscriptionStatus) return true
	return (TERMINAL_SUBSCRIPTION_STATUSES as readonly string[]).includes(subscriptionStatus)
}
