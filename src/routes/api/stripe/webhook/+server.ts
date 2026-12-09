import { handleStripeWebhook } from "#lib/server/billing/webhook.ts"

import type { RequestHandler } from "./$types"

export const POST: RequestHandler = async ({ request }) => {
	const payload = await request.text()
	const signature = request.headers.get("stripe-signature")
	const result = await handleStripeWebhook(payload, signature)
	if (!result.ok) {
		return new Response("Webhook error", { status: result.status })
	}
	return new Response(null, { status: 200 })
}
