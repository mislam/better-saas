import { auth } from "#lib/server/auth/index.ts"

import { consumeUnverifiedSignInEmail } from "./rate-limit.ts"

/** Sends another verification link, at most once per address per hour. */
export async function sendUnverifiedSignInEmail(
	email: string,
	callbackURL: string,
): Promise<boolean> {
	const limit = await consumeUnverifiedSignInEmail(email)
	if (!limit.allowed) return false
	try {
		await auth.api.sendVerificationEmail({
			body: { email, callbackURL },
		})
	} catch {
		return false
	}
	return true
}
