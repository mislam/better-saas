import { type BillingPlanPriceEnv, billingPlans } from "#lib/app.ts"
import * as privateEnv from "$app/env/private"

function priceEnvValues(): Record<BillingPlanPriceEnv, string | undefined> {
	return {
		STRIPE_PRICE_PRO: privateEnv.STRIPE_PRICE_PRO,
	}
}

export type ResolvedBillingPlan = {
	name: string
	priceId: string
}

export function resolvedBillingPlans(): ResolvedBillingPlan[] {
	const plans: ResolvedBillingPlan[] = []
	for (const plan of billingPlans) {
		const raw = priceEnvValues()[plan.priceEnv]
		const priceId = raw?.trim()
		if (priceId) plans.push({ name: plan.name, priceId })
	}
	return plans
}

export function planNameForPriceId(priceId: string | null | undefined): string | null {
	if (!priceId) return null
	return resolvedBillingPlans().find((plan) => plan.priceId === priceId)?.name ?? null
}
