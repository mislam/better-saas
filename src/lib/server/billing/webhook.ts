import type Stripe from "stripe"

import { STRIPE_WEBHOOK_SECRET } from "$app/env/private"

import { stripeClient } from "./stripe-client.ts"
import { subscriptionStateFromStripe } from "./subscription-state.ts"
import {
	findUserIdByStripeCustomer,
	upsertStripeCustomer,
	upsertSubscriptionState,
} from "./user-billing.ts"

export type WebhookHandleResult = { ok: true } | { ok: false; status: number }

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session): Promise<void> {
	const userId = session.client_reference_id ?? session.metadata?.userId
	if (!userId) return
	const customer = session.customer
	if (!customer) return
	const customerId = typeof customer === "string" ? customer : customer.id
	await upsertStripeCustomer(userId, customerId)
}

async function handleSubscription(subscription: Stripe.Subscription): Promise<void> {
	const customerId =
		typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id
	let userId = await findUserIdByStripeCustomer(customerId)
	userId ??= subscription.metadata?.userId ?? null
	if (!userId) return

	await upsertSubscriptionState(userId, subscriptionStateFromStripe(subscription, customerId))
}

export async function handleStripeWebhook(
	payload: string,
	signature: string | null,
): Promise<WebhookHandleResult> {
	if (!STRIPE_WEBHOOK_SECRET?.trim()) {
		return { ok: false, status: 503 }
	}
	if (!signature) {
		return { ok: false, status: 400 }
	}

	let event: Stripe.Event
	try {
		event = stripeClient().webhooks.constructEvent(payload, signature, STRIPE_WEBHOOK_SECRET)
	} catch {
		return { ok: false, status: 400 }
	}

	switch (event.type) {
		case "checkout.session.completed":
			await handleCheckoutSessionCompleted(event.data.object)
			break
		case "customer.subscription.created":
		case "customer.subscription.updated":
		case "customer.subscription.deleted":
			await handleSubscription(event.data.object)
			break
		default:
			break
	}

	return { ok: true }
}
