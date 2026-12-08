import { consumeRateLimit, type RateLimitBucket } from "#lib/server/rate-limit/consume.ts"

import { tooManyAttemptsMessage } from "../auth/messages.ts"
import { readClientAddress } from "../auth/rate-limit.ts"

const minuteMs = 60_000

export type SettingsRateLimitAction = "change-password"

const rules: Record<
	SettingsRateLimitAction,
	{ user: { windowMs: number; max: number }; client: { windowMs: number; max: number } }
> = {
	"change-password": {
		user: { windowMs: 10 * minuteMs, max: 5 },
		client: { windowMs: 10 * minuteMs, max: 20 },
	},
}

export function settingsRateLimitBuckets(input: {
	action: SettingsRateLimitAction
	userId: string
	clientAddress: string | null
}): RateLimitBucket[] {
	const rule = rules[input.action]
	const buckets: RateLimitBucket[] = [
		{ key: `settings:${input.action}:user:${input.userId}`, ...rule.user },
	]
	const clientAddress = input.clientAddress?.trim() ?? ""
	if (clientAddress.length > 0) {
		buckets.push({ key: `settings:${input.action}:client:${clientAddress}`, ...rule.client })
	}
	return buckets
}

export function consumeSettingsRateLimit(input: {
	action: SettingsRateLimitAction
	userId: string
	clientAddress: string | null
	now?: number
}) {
	return consumeRateLimit({
		buckets: settingsRateLimitBuckets(input),
		now: input.now,
	})
}

export function readSettingsClientAddress(read: () => string): string | null {
	return readClientAddress(read)
}

export function settingsRateLimitFailure() {
	return { message: tooManyAttemptsMessage }
}
