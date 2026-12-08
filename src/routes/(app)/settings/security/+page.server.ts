import { fail } from "@sveltejs/kit"

import { passwordRuleMessage } from "#lib/auth/password.ts"
import { requireUser } from "#lib/server/auth/access.ts"
import { auth } from "#lib/server/auth/index.ts"
import { authSignInUiOptions } from "#lib/server/auth/sign-in-ui.ts"
import { settingsAccountMethods } from "#lib/server/settings/account-methods.ts"
import { changePasswordErrorMessage } from "#lib/server/settings/change-password-error.ts"
import {
	consumeSettingsRateLimit,
	readSettingsClientAddress,
	settingsRateLimitFailure,
} from "#lib/server/settings/rate-limit.ts"

import type { Actions, PageServerLoad } from "./$types"

export const load: PageServerLoad = async (event) => {
	const user = requireUser(event)
	const methods = await settingsAccountMethods(user.id)
	const { google } = authSignInUiOptions()
	return {
		hasPassword: methods.hasPassword,
		google,
		googleLinked: methods.googleLinked,
		googleAccountId: methods.googleAccountId,
	}
}

export const actions: Actions = {
	changePassword: async (event) => {
		const user = requireUser(event)
		const formData = await event.request.formData()
		const currentPassword = formData.get("currentPassword")?.toString() ?? ""
		const newPassword = formData.get("newPassword")?.toString() ?? ""
		const ruleMessage = passwordRuleMessage(newPassword)
		if (ruleMessage) {
			return fail(400, {
				passwordError: ruleMessage,
				passwordForm: "change" as const,
			})
		}

		const clientAddress = readSettingsClientAddress(() => event.getClientAddress())
		const limit = await consumeSettingsRateLimit({
			action: "change-password",
			userId: user.id,
			clientAddress,
		})
		if (!limit.allowed) return fail(429, settingsRateLimitFailure())

		try {
			await auth.api.changePassword({
				body: { currentPassword, newPassword },
				headers: event.request.headers,
			})
		} catch (error) {
			const message = changePasswordErrorMessage(error, "Could not change password.")
			return fail(400, { passwordError: message, passwordForm: "change" as const })
		}

		return { passwordSuccess: true as const, passwordForm: "change" as const }
	},
}
