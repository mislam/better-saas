import { redirect } from "@sveltejs/kit"

import { homePath } from "#lib/server/auth/access.ts"
import { authSignInUiOptions } from "#lib/server/auth/sign-in-ui.ts"

import type { LayoutServerLoad } from "./$types"

export const load: LayoutServerLoad = (event) => {
	const user = event.locals.user
	if (user) redirect(302, homePath(user))
	return { signIn: authSignInUiOptions() }
}
