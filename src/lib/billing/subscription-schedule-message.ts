export type SubscriptionScheduleInput = {
	subscriptionStatus: string | null | undefined
	currentPeriodEnd: string | Date | null | undefined
	cancelAtPeriodEnd: boolean | null | undefined
	endedAt: string | Date | null | undefined
}

export function formatBillingDate(value: string | Date): string {
	const date = value instanceof Date ? value : new Date(value)
	return date.toLocaleDateString(undefined, {
		month: "long",
		day: "numeric",
		year: "numeric",
	})
}

/** Renewal / end copy for Settings → Billing. Returns null when there is nothing to show. */
export function subscriptionScheduleMessage(input: SubscriptionScheduleInput): string | null {
	const status = input.subscriptionStatus
	const cancelAtPeriodEnd = Boolean(input.cancelAtPeriodEnd)
	const periodEnd = input.currentPeriodEnd ? formatBillingDate(input.currentPeriodEnd) : null

	if (status === "canceled" || status === "incomplete_expired") {
		if (input.endedAt) {
			return `Your subscription ended on ${formatBillingDate(input.endedAt)}.`
		}
		return "Your subscription has ended."
	}

	if (!periodEnd) return null

	if (status === "trialing") {
		if (cancelAtPeriodEnd) {
			return `Your trial ends on ${periodEnd}. Your plan will not renew.`
		}
		return `Your trial ends on ${periodEnd}.`
	}

	if (status === "active") {
		if (cancelAtPeriodEnd) {
			return `Your subscription ends on ${periodEnd}. It will not renew.`
		}
		return `Your subscription will auto-renew on ${periodEnd}.`
	}

	return null
}
