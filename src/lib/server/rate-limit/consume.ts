import { asc, eq, inArray, sql } from "drizzle-orm"

import { db } from "#lib/server/db/index.ts"
import { rateLimit } from "#lib/server/db/schema.ts"

export type RateLimitCurrent = {
	count: number
	windowStartedAt: number
}

export type RateLimitInputBucket = {
	key: string
	windowMs: number
	max: number
	current: RateLimitCurrent | null
}

export type RateLimitNextBucket = {
	key: string
	count: number
	windowStartedAt: number
	windowMs: number
}

export type RateLimitBucket = {
	key: string
	windowMs: number
	max: number
}

function assertRule(bucket: { windowMs: number; max: number }) {
	if (bucket.windowMs <= 0 || bucket.max < 1) throw new Error("Rate limit rule is invalid")
}

/** Fixed window from the first hit. A full bucket keeps its start so retries do not slide it. */
export function applyRateLimit(
	buckets: RateLimitInputBucket[],
	now: number,
): { allowed: boolean; next: RateLimitNextBucket[] } {
	for (const bucket of buckets) assertRule(bucket)

	const next = buckets.map((bucket) => {
		const current = bucket.current
		const expired = current === null || now >= current.windowStartedAt + bucket.windowMs
		if (expired) {
			return {
				key: bucket.key,
				count: 1,
				windowStartedAt: now,
				windowMs: bucket.windowMs,
				allowed: true,
			}
		}
		if (current.count >= bucket.max) {
			return {
				key: bucket.key,
				count: current.count,
				windowStartedAt: current.windowStartedAt,
				windowMs: bucket.windowMs,
				allowed: false,
			}
		}
		return {
			key: bucket.key,
			count: current.count + 1,
			windowStartedAt: current.windowStartedAt,
			windowMs: bucket.windowMs,
			allowed: true,
		}
	})

	return {
		allowed: next.every((bucket) => bucket.allowed),
		next: next.map((bucket) => ({
			key: bucket.key,
			count: bucket.count,
			windowStartedAt: bucket.windowStartedAt,
			windowMs: bucket.windowMs,
		})),
	}
}

export async function consumeRateLimit(input: {
	buckets: RateLimitBucket[]
	now?: number
}): Promise<{ allowed: boolean }> {
	if (input.buckets.length === 0) return { allowed: true }
	for (const bucket of input.buckets) assertRule(bucket)

	const now = input.now ?? Date.now()
	const sorted = [...input.buckets].sort((a, b) => a.key.localeCompare(b.key))

	return db.transaction(async (tx) => {
		await tx
			.insert(rateLimit)
			.values(
				sorted.map((bucket) => ({
					key: bucket.key,
					count: 0,
					windowStartedAt: new Date(0),
					windowMs: bucket.windowMs,
				})),
			)
			.onConflictDoNothing()

		const rows = await tx
			.select()
			.from(rateLimit)
			.where(
				inArray(
					rateLimit.key,
					sorted.map((bucket) => bucket.key),
				),
			)
			.orderBy(asc(rateLimit.key))
			.for("update")

		const byKey = new Map(rows.map((row) => [row.key, row]))
		const applied = applyRateLimit(
			input.buckets.map((bucket) => {
				const row = byKey.get(bucket.key)
				// count 0 is the insert placeholder. A stored bucket count is at least 1.
				const current =
					row && row.count > 0
						? { count: row.count, windowStartedAt: row.windowStartedAt.getTime() }
						: null
				return { ...bucket, current }
			}),
			now,
		)

		for (const bucket of applied.next) {
			await tx
				.update(rateLimit)
				.set({
					count: bucket.count,
					windowStartedAt: new Date(bucket.windowStartedAt),
					windowMs: bucket.windowMs,
				})
				.where(eq(rateLimit.key, bucket.key))
		}

		const expired = sql`${rateLimit.windowStartedAt} + (${rateLimit.windowMs} * interval '1 millisecond') <= ${new Date(now)}`
		// Skip rows another request already locked. Waiting here can deadlock with their locks.
		await tx
			.delete(rateLimit)
			.where(
				inArray(
					rateLimit.key,
					tx
						.select({ key: rateLimit.key })
						.from(rateLimit)
						.where(expired)
						.for("update", { skipLocked: true }),
				),
			)

		return { allowed: applied.allowed }
	})
}
