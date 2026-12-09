import { STRIPE_SECRET_KEY } from "$app/env/private"

import { resolvedBillingPlans } from "./plans.ts"

export function isBillingEnabled(): boolean {
	return Boolean(STRIPE_SECRET_KEY?.trim()) && resolvedBillingPlans().length > 0
}
