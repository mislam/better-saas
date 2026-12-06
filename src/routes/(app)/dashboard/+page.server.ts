import { redirect } from "@sveltejs/kit"

import { auth } from "#lib/server/auth/index.ts"

import type { Actions } from "./$types"

export const actions: Actions = {
	signOut: async (event) => {
		await auth.api.signOut({ headers: event.request.headers })
		redirect(302, "/login")
	},
}
