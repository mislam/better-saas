import { consumeRateLimit, type RateLimitBucket } from "#lib/server/rate-limit/consume.ts"

import { tooManyAttemptsMessage } from "./messages.ts"
import { normalizeAuthEmail } from "./normalize-email.ts"

const minuteMs = 60_000
const hourMs = 60 * minuteMs
const dayMs = 24 * hourMs

export type AuthRateLimitAction = "sign-in" | "sign-up" | "verification-resend" | "password-reset"

const rules: Record<
	AuthRateLimitAction,
	{ email: { windowMs: number; max: number }; client: { windowMs: number; max: number } }
> = {
	"sign-in": {
		email: { windowMs: 10 * minuteMs, max: 5 },
		client: { windowMs: 10 * minuteMs, max: 40 },
	},
	"sign-up": {
		email: { windowMs: hourMs, max: 5 },
		client: { windowMs: hourMs, max: 20 },
	},
	"verification-resend": {
		email: { windowMs: hourMs, max: 3 },
		client: { windowMs: hourMs, max: 10 },
	},
	"password-reset": {
		email: { windowMs: hourMs, max: 3 },
		client: { windowMs: hourMs, max: 10 },
	},
}

export function readClientAddress(read: () => string): string | null {
	try {
		const address = read().trim()
		return address.length > 0 ? address : null
	} catch {
		return null
	}
}

export function authRateLimitBuckets(input: {
	action: AuthRateLimitAction
	email: string
	clientAddress: string | null
}): RateLimitBucket[] {
	const email = normalizeAuthEmail(input.email)
	const rule = rules[input.action]
	const buckets: RateLimitBucket[] = [{ key: `auth:${input.action}:email:${email}`, ...rule.email }]
	const clientAddress = input.clientAddress?.trim() ?? ""
	if (clientAddress.length > 0) {
		buckets.push({ key: `auth:${input.action}:client:${clientAddress}`, ...rule.client })
	}
	return buckets
}

/** One verification email per address per hour when sign-in is blocked for an unverified address. */
export function unverifiedSignInEmailBuckets(email: string): RateLimitBucket[] {
	return [
		{
			key: `auth:unverified-sign-in:email:${normalizeAuthEmail(email)}`,
			windowMs: hourMs,
			max: 1,
		},
	]
}

export function consumeUnverifiedSignInEmail(email: string, now?: number) {
	return consumeRateLimit({ buckets: unverifiedSignInEmailBuckets(email), now })
}

/** One Google sign-in notice per address per day. Further attempts send nothing. */
export function googleSignInNoticeBuckets(email: string): RateLimitBucket[] {
	return [
		{
			key: `auth:google-sign-in-notice:email:${normalizeAuthEmail(email)}`,
			windowMs: dayMs,
			max: 1,
		},
	]
}

export function consumeGoogleSignInNotice(email: string, now?: number) {
	return consumeRateLimit({ buckets: googleSignInNoticeBuckets(email), now })
}

export function consumeAuthRateLimit(input: {
	action: AuthRateLimitAction
	email: string
	clientAddress: string | null
	now?: number
}) {
	return consumeRateLimit({ buckets: authRateLimitBuckets(input), now: input.now })
}

export function authRateLimitFailure(action: AuthRateLimitAction, email: string) {
	if (action === "verification-resend") return { resendMessage: tooManyAttemptsMessage }
	if (action === "password-reset") return { message: tooManyAttemptsMessage }
	return { message: tooManyAttemptsMessage, email, continued: true as const }
}
