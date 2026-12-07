import { redirect } from "@sveltejs/kit"

import { homePath, requireUser } from "#lib/server/auth/access.ts"

import type { LayoutServerLoad } from "./$types"

export const load: LayoutServerLoad = (event) => {
	const user = requireUser(event)
	const destination = homePath(user)
	if (destination === "/onboarding") redirect(302, destination)
	return { user }
}
