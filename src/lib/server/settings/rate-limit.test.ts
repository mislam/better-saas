import { describe, expect, it } from "vitest"

import { applyRateLimit } from "#lib/server/rate-limit/consume.ts"

import { settingsRateLimitBuckets } from "./rate-limit.ts"

describe("settingsRateLimitBuckets", () => {
	it("names keys per user and action", () => {
		const buckets = settingsRateLimitBuckets({
			action: "change-password",
			userId: "user-1",
			clientAddress: "203.0.113.1",
		})
		expect(buckets.map((bucket) => bucket.key)).toEqual([
			"settings:change-password:user:user-1",
			"settings:change-password:client:203.0.113.1",
		])
	})

	it("blocks after the per-user max within the window", () => {
		const bucket = settingsRateLimitBuckets({
			action: "change-password",
			userId: "user-2",
			clientAddress: null,
		})[0]
		const now = 1_000
		let current: { count: number; windowStartedAt: number } | null = null
		for (let attempt = 0; attempt < bucket.max; attempt++) {
			const result = applyRateLimit([{ ...bucket, current }], now)
			expect(result.allowed).toBe(true)
			const next = result.next[0]
			current = { count: next.count, windowStartedAt: next.windowStartedAt }
		}
		expect(applyRateLimit([{ ...bucket, current }], now).allowed).toBe(false)
	})
})
