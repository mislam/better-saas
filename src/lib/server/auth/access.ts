import { error, redirect, type RequestEvent } from "@sveltejs/kit"

import { isPlatformAdmin } from "#lib/auth/platform-admin.ts"
import { type OnboardingAnswers, onboardingComplete } from "#lib/onboarding/fields.ts"

export { isPlatformAdmin }

export function homePath(user: {
	role?: string | null
	profile?: OnboardingAnswers | null
}): "/admin" | "/dashboard" | "/onboarding" {
	if (isPlatformAdmin(user)) return "/admin"
	if (onboardingComplete(user.profile ?? {})) return "/dashboard"
	return "/onboarding"
}

export function requireUser(event: RequestEvent) {
	const user = event.locals.user
	if (!user) redirect(302, "/login")
	return user
}

export function requireAdmin(event: RequestEvent) {
	const user = event.locals.user
	if (!user || !isPlatformAdmin(user)) error(404, "Not found")
	return user
}
