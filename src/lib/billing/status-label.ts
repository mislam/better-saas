const labels: Record<string, string> = {
	active: "Active",
	canceled: "Canceled",
	incomplete: "Incomplete",
	incomplete_expired: "Expired",
	past_due: "Past due",
	paused: "Paused",
	trialing: "Trialing",
	unpaid: "Unpaid",
}

export function subscriptionStatusLabel(status: string | null | undefined): string | null {
	if (!status) return null
	return labels[status] ?? null
}

/** Semantic text class for Stripe subscription status (see docs/ui.md). */
export function subscriptionStatusTextClass(status: string | null | undefined): string {
	switch (status) {
		case "active":
		case "trialing":
			return "text-success"
		case "past_due":
		case "unpaid":
		case "incomplete":
		case "incomplete_expired":
			return "text-destructive"
		case "paused":
			return "text-info"
		case "canceled":
			return "text-muted-foreground"
		default:
			return "text-muted-foreground"
	}
}
