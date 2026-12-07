import { fail, redirect } from "@sveltejs/kit"
import { APIError } from "better-auth/api"

import { isValidAuthEmail } from "#lib/auth/email.ts"
import { nameFromEmail } from "#lib/auth/name-from-email.ts"
import { passwordRuleMessage } from "#lib/auth/password.ts"
import { homePath } from "#lib/server/auth/access.ts"
import { auth } from "#lib/server/auth/index.ts"
import { unverifiedSignInMessage } from "#lib/server/auth/messages.ts"
import { normalizeAuthEmail } from "#lib/server/auth/normalize-email.ts"
import { parseAuthEmail } from "#lib/server/auth/parse-email.ts"
import {
	authRateLimitFailure,
	consumeAuthRateLimit,
	consumeGoogleSignInNotice,
	readClientAddress,
} from "#lib/server/auth/rate-limit.ts"
import {
	duplicateSignUpNotice,
	existingEmailSignUpOutcome,
} from "#lib/server/auth/signup-existing-email.ts"
import { shouldSendSignupVerificationResend } from "#lib/server/auth/signup-resend.ts"
import { sendUnverifiedSignInEmail } from "#lib/server/auth/unverified-sign-in.ts"
import { findSignInMethods, findUserByAuthEmail } from "#lib/server/auth/user-by-email.ts"
import { sendEmail } from "#lib/server/email/send-email.ts"
import { googleSignInEmail } from "#lib/server/email/templates.ts"
import { APP_URL } from "$app/env/private"

import type { Actions, PageServerLoad } from "./$types"

const verifiedPath = "/verified"

const resendMinimumMs = 500

async function sendGoogleSignInNotice(userId: string, email: string) {
	const methods = await findSignInMethods(userId)
	if (duplicateSignUpNotice(methods) !== "google") return
	const limit = await consumeGoogleSignInNotice(email)
	if (!limit.allowed) return
	const message = googleSignInEmail(new URL("/login", APP_URL).href)
	sendEmail({ to: email, ...message })
}

async function pauseResendMinimum(start: number) {
	const remaining = resendMinimumMs - (Date.now() - start)
	if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining))
}

export const load: PageServerLoad = ({ url }) => {
	const raw = url.searchParams.get("email")
	const initialEmail = raw && isValidAuthEmail(raw) ? normalizeAuthEmail(raw) : ""
	return { initialEmail }
}

export const actions: Actions = {
	signUp: async (event) => {
		const formData = await event.request.formData()
		const parsed = parseAuthEmail(formData.get("email")?.toString() ?? "")
		if ("message" in parsed) return fail(400, { message: parsed.message })
		const { email } = parsed
		const password = formData.get("password")?.toString() ?? ""
		const ruleMessage = passwordRuleMessage(password)
		if (ruleMessage) return fail(400, { message: ruleMessage, email })

		const clientAddress = readClientAddress(() => event.getClientAddress())
		const limit = await consumeAuthRateLimit({ action: "sign-up", email, clientAddress })
		if (!limit.allowed) return fail(429, authRateLimitFailure("sign-up", email))

		const existing = await findUserByAuthEmail(email)
		if (existing) {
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
				const outcome = existingEmailSignUpOutcome(error)
				if (outcome.kind === "verify-first") {
					const sent = await sendUnverifiedSignInEmail(email, verifiedPath)
					return fail(403, { message: unverifiedSignInMessage(sent), email })
				}
				if (outcome.kind === "check-inbox") {
					await sendGoogleSignInNotice(existing.id, email)
					return { ok: true, email }
				}
				if (error instanceof APIError) {
					return fail(error.statusCode, {
						message: error.message || "Registration failed",
						email,
					})
				}
				return fail(500, { message: "Unexpected error", email })
			}
			return redirect(302, homePath(result.user))
		}

		try {
			await auth.api.signUpEmail({
				body: {
					email,
					password,
					name: nameFromEmail(email),
					callbackURL: verifiedPath,
				},
			})
		} catch (error) {
			if (error instanceof APIError) {
				return fail(error.statusCode, {
					message: error.message || "Registration failed",
					email,
				})
			}
			return fail(500, { message: "Unexpected error", email })
		}

		return { ok: true, email }
	},
	resend: async (event) => {
		const formData = await event.request.formData()
		const parsedEmail = parseAuthEmail(formData.get("email")?.toString() ?? "")
		if ("message" in parsedEmail) return fail(400, { resendMessage: parsedEmail.message })
		const { email } = parsedEmail

		const clientAddress = readClientAddress(() => event.getClientAddress())
		const limit = await consumeAuthRateLimit({
			action: "verification-resend",
			email,
			clientAddress,
		})
		if (!limit.allowed) return fail(429, authRateLimitFailure("verification-resend", email))

		const start = Date.now()
		const existing = await findUserByAuthEmail(email)

		if (!shouldSendSignupVerificationResend(existing)) {
			if (existing) await sendGoogleSignInNotice(existing.id, email)
			await pauseResendMinimum(start)
			return { ok: true, email, resent: true }
		}

		try {
			await auth.api.sendVerificationEmail({
				body: { email, callbackURL: verifiedPath },
			})
		} catch (error) {
			await pauseResendMinimum(start)
			if (error instanceof APIError) {
				return fail(error.statusCode, {
					resendMessage: error.message || "Could not resend the email",
				})
			}
			return fail(500, { resendMessage: "Unexpected error" })
		}

		return { ok: true, email, resent: true }
	},
}
