import { eq } from "drizzle-orm"
import type Stripe from "stripe"

import { db } from "#lib/server/db/index.ts"
import { userBilling } from "#lib/server/db/schema.ts"

import { stripeClient } from "./stripe-client.ts"
import { emptyStoredSubscriptionFields, readUserBilling } from "./user-billing.ts"

function isMissingCustomer(error: unknown): boolean {
	if (!error || typeof error !== "object" || !("code" in error)) return false
	return (error as Stripe.errors.StripeError).code === "resource_missing"
}

export async function stripeCustomerIsActive(customerId: string): Promise<boolean> {
	try {
		const customer = await stripeClient().customers.retrieve(customerId)
		return !("deleted" in customer && customer.deleted)
	} catch (error) {
		if (isMissingCustomer(error)) return false
		throw error
	}
}

/** Clears a stale Stripe customer id so Checkout can create a new customer. */
export async function clearStripeCustomerId(userId: string): Promise<void> {
	await db
		.update(userBilling)
		.set({ stripeCustomerId: null, ...emptyStoredSubscriptionFields() })
		.where(eq(userBilling.userId, userId))
}

export async function reconcileStripeCustomer(userId: string): Promise<void> {
	const row = await readUserBilling(userId)
	if (!row?.stripeCustomerId) return
	const active = await stripeCustomerIsActive(row.stripeCustomerId)
	if (!active) await clearStripeCustomerId(userId)
}
