import { fail } from "@sveltejs/kit"

import { requireUser } from "#lib/server/auth/access.ts"
import { parseDisplayName } from "#lib/server/settings/display-name.ts"
import { saveProfileName } from "#lib/server/settings/save-profile.ts"

import type { Actions, PageServerLoad } from "./$types"

export const load: PageServerLoad = (event) => {
	const user = requireUser(event)
	return {
		name: user.name,
	}
}

export const actions: Actions = {
	save: async (event) => {
		const user = requireUser(event)
		const formData = await event.request.formData()
		const parsed = parseDisplayName(formData.get("name")?.toString() ?? "")
		if ("error" in parsed) {
			return fail(400, { error: parsed.error, name: formData.get("name")?.toString() ?? "" })
		}

		await saveProfileName(event.request, user.id, user.profile ?? {}, parsed.name)
		return { success: true as const, name: parsed.name }
	},
}
