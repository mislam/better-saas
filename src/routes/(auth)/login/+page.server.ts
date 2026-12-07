import { fail, redirect } from "@sveltejs/kit"
import { APIError } from "better-auth/api"

import { homePath } from "#lib/server/auth/access.ts"
import { auth } from "#lib/server/auth/index.ts"
import { unverifiedSignInMessage } from "#lib/server/auth/messages.ts"
import { parseAuthEmail } from "#lib/server/auth/parse-email.ts"
import {
	authRateLimitFailure,
	consumeAuthRateLimit,
	readClientAddress,
} from "#lib/server/auth/rate-limit.ts"
import { signInErrorMessage } from "#lib/server/auth/sign-in-error-message.ts"
import { sendUnverifiedSignInEmail } from "#lib/server/auth/unverified-sign-in.ts"

import type { Actions } from "./$types"

const verifiedPath = "/verified"

async function actionError(error: unknown, fallback: string, email: string) {
	if (error instanceof APIError) {
		if (error.statusCode === 403) {
			const sent = await sendUnverifiedSignInEmail(email, verifiedPath)
			return fail(403, { message: unverifiedSignInMessage(sent), email, continued: true })
		}
		return fail(error.statusCode, {
			message: signInErrorMessage(error, fallback),
			email,
			continued: true,
		})
	}
	return fail(500, { message: "Unexpected error", email, continued: true })
}

export const actions: Actions = {
	signIn: async (event) => {
		const formData = await event.request.formData()
		const parsed = parseAuthEmail(formData.get("email")?.toString() ?? "")
		if ("message" in parsed) {
			return fail(400, { message: parsed.message, email: formData.get("email")?.toString() ?? "" })
		}
		const { email } = parsed
		const password = formData.get("password")?.toString() ?? ""
		const clientAddress = readClientAddress(() => event.getClientAddress())
		const limit = await consumeAuthRateLimit({ action: "sign-in", email, clientAddress })
		if (!limit.allowed) return fail(429, authRateLimitFailure("sign-in", email))

		let result
		try {
			result = await auth.api.signInEmail({
				body: {
					email,
					password,
					callbackURL: verifiedPath,
				},
			})
		} catch (error) {
			return await actionError(error, "Sign-in failed", email)
		}

		return redirect(302, homePath(result.user))
	},
}
