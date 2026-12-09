import Stripe from "stripe"

import { STRIPE_SECRET_KEY } from "$app/env/private"

import { isBillingEnabled } from "./config.ts"

let client: Stripe | undefined

export function stripeClient(): Stripe {
	if (!isBillingEnabled() || !STRIPE_SECRET_KEY) {
		throw new Error("Stripe is not configured")
	}
	client ??= new Stripe(STRIPE_SECRET_KEY)
	return client
}
