import type { OnboardingField } from "#lib/onboarding/fields.ts"

/** Facts about this product that ship with the code. */
export const appName = "Better SaaS"

/** Questions asked before a non-admin can open the app. `name` is the stored key. `label` is the question. */
export const onboardingFields: readonly OnboardingField[] = [
	{
		name: "name",
		label: "Name",
		type: "text",
	},
	{
		name: "source",
		label: "How did you hear about us?",
		type: "list",
		values: [
			"Search engine",
			"Social media",
			"Friend or colleague",
			"AI assistant",
			"YouTube",
			"Other",
		],
	},
]

/** Stripe Price IDs come from private env vars named here. An empty list hides billing. */
export const billingPlans = [
	{ name: "Pro", priceEnv: "STRIPE_PRICE_PRO" },
] as const satisfies readonly { name: string; priceEnv: "STRIPE_PRICE_PRO" }[]

export type BillingPlanPriceEnv = (typeof billingPlans)[number]["priceEnv"]
