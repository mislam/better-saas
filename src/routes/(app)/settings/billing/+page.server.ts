import { error, fail, isRedirect, redirect, type RequestEvent } from "@sveltejs/kit"

import { requireUser } from "#lib/server/auth/access.ts"
import { createCheckoutSessionUrl } from "#lib/server/billing/checkout.ts"
import { isImpersonatedSession } from "#lib/server/billing/impersonation.ts"
import { resolvedBillingPlans } from "#lib/server/billing/plans.ts"
import { createPortalSessionUrl } from "#lib/server/billing/portal.ts"
import { canOpenBillingSettings } from "#lib/server/billing/settings-access.ts"
import { syncBillingSubscriptionFromStripe } from "#lib/server/billing/sync-subscription.ts"
import { readBillingStatus } from "#lib/server/billing/user-billing.ts"

import type { Actions, PageServerLoad } from "./$types"

const checkoutFlashCookie = "billing_checkout"

function readCheckoutFlash(cookies: RequestEvent["cookies"]): "success" | "canceled" | null {
	const value = cookies.get(checkoutFlashCookie)
	if (value !== "success" && value !== "canceled") return null
	cookies.delete(checkoutFlashCookie, { path: "/" })
	return value
}

function requireBillingUser(event: RequestEvent) {
	const user = requireUser(event)
	if (!canOpenBillingSettings(user, event.locals.session)) error(404, "Not found")
	return user
}

export const load: PageServerLoad = async (event) => {
	const user = requireBillingUser(event)

	const checkout = event.url.searchParams.get("checkout")
	if (checkout === "success" || checkout === "canceled") {
		event.cookies.set(checkoutFlashCookie, checkout, {
			path: "/",
			maxAge: 60,
			httpOnly: true,
			sameSite: "lax",
			secure: event.url.protocol === "https:",
		})
		redirect(303, event.url.pathname)
	}

	await syncBillingSubscriptionFromStripe(user.id)
	const status = await readBillingStatus(user.id)
	const plans = resolvedBillingPlans()
	return {
		plans,
		status,
		hasStripeCustomer: Boolean(status?.stripeCustomerId),
		checkoutNotice: readCheckoutFlash(event.cookies),
	}
}

function impersonationFailure() {
	return fail(403, { error: "Billing is not available while viewing another account." as const })
}

export const actions: Actions = {
	checkout: async (event) => {
		const user = requireBillingUser(event)
		if (isImpersonatedSession(event.locals.session)) return impersonationFailure()

		const formData = await event.request.formData()
		const priceId = formData.get("priceId")?.toString() ?? ""
		try {
			const url = await createCheckoutSessionUrl(user.id, user.email, priceId)
			redirect(303, url, { external: true })
		} catch (error_) {
			if (isRedirect(error_)) throw error_
			const message =
				error_ instanceof Error && error_.message === "Subscription exists"
					? ("You already have a subscription. Use Manage in Stripe to update or cancel it." as const)
					: ("Could not start checkout." as const)
			return fail(400, { error: message })
		}
	},
	portal: async (event) => {
		const user = requireBillingUser(event)
		if (isImpersonatedSession(event.locals.session)) return impersonationFailure()

		try {
			const url = await createPortalSessionUrl(user.id)
			redirect(303, url, { external: true })
		} catch (error_) {
			if (isRedirect(error_)) throw error_
			const message =
				error_ instanceof Error && error_.message === "No Stripe customer"
					? ("This Stripe customer is no longer available. Refresh the page, then subscribe again." as const)
					: ("Could not open the billing portal." as const)
			return fail(400, { error: message })
		}
	},
}
