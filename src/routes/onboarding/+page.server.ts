import { fail, redirect } from "@sveltejs/kit"

import { nameFromEmail } from "#lib/auth/name-from-email.ts"
import { parseOnboardingForm } from "#lib/onboarding/fields.ts"
import { homePath } from "#lib/server/auth/access.ts"
import { saveOnboarding } from "#lib/server/onboarding/save.ts"

import type { Actions, PageServerLoad } from "./$types"

function prefill(user: { name: string; email: string; profile: Record<string, string> }) {
	const values = { ...user.profile }
	if (!values.name && user.name !== nameFromEmail(user.email)) values.name = user.name
	return values
}

export const load: PageServerLoad = (event) => {
	const user = event.locals.user
	if (!user) redirect(302, "/login")
	if (homePath(user) !== "/onboarding") redirect(302, homePath(user))
	return { values: prefill(user) }
}

export const actions: Actions = {
	save: async (event) => {
		const user = event.locals.user
		if (!user) redirect(302, "/login")
		if (homePath(user) !== "/onboarding") redirect(302, homePath(user))

		const formData = await event.request.formData()
		const parsed = parseOnboardingForm(formData)
		if ("errors" in parsed) {
			const values: Record<string, string> = {}
			for (const [key, value] of formData.entries()) {
				if (typeof value === "string") values[key] = value
			}
			return fail(400, { errors: parsed.errors, values })
		}

		await saveOnboarding(event.request, user.id, parsed.answers)
		redirect(302, homePath({ ...user, profile: parsed.answers }))
	},
}
