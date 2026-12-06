import { fail } from "@sveltejs/kit"
import { APIError } from "better-auth/api"

import { auth } from "#lib/server/auth/index.ts"
import { parseAuthEmail } from "#lib/server/auth/parse-email.ts"
import {
	authRateLimitFailure,
	consumeAuthRateLimit,
	readClientAddress,
} from "#lib/server/auth/rate-limit.ts"

import type { Actions } from "./$types"

const resetPath = "/reset-password"
const resetSent = "If an account exists for that email, we sent a reset link."

function actionError(error: unknown, fallback: string) {
	if (error instanceof APIError) {
		return fail(error.statusCode, { message: error.message || fallback })
	}
	return fail(500, { message: "Unexpected error" })
}

export const actions: Actions = {
	default: async (event) => {
		const formData = await event.request.formData()
		const parsed = parseAuthEmail(formData.get("email")?.toString() ?? "")
		if ("message" in parsed) return fail(400, { message: parsed.message })

		const clientAddress = readClientAddress(() => event.getClientAddress())
		const limit = await consumeAuthRateLimit({
			action: "password-reset",
			email: parsed.email,
			clientAddress,
		})
		if (!limit.allowed) return fail(429, authRateLimitFailure("password-reset", parsed.email))

		try {
			await auth.api.requestPasswordReset({
				body: {
					email: parsed.email,
					redirectTo: resetPath,
				},
			})
		} catch (error) {
			return actionError(error, "Could not send a reset link")
		}

		return { ok: true, message: resetSent }
	},
}
