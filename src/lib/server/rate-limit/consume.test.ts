import { describe, expect, it } from "vitest"

import { applyRateLimit, type RateLimitInputBucket } from "./consume.ts"

function bucket(
	overrides: Partial<RateLimitInputBucket> & Pick<RateLimitInputBucket, "current">,
): RateLimitInputBucket {
	return {
		key: "email",
		windowMs: 1_000,
		max: 5,
		...overrides,
	}
}

describe("applyRateLimit", () => {
	it("starts a window on the first hit", () => {
		expect(applyRateLimit([bucket({ current: null })], 50)).toEqual({
			allowed: true,
			next: [{ key: "email", count: 1, windowStartedAt: 50, windowMs: 1_000 }],
		})
	})

	it("increments a hit under the max and keeps the window start", () => {
		expect(applyRateLimit([bucket({ current: { count: 2, windowStartedAt: 50 } })], 80)).toEqual({
			allowed: true,
			next: [{ key: "email", count: 3, windowStartedAt: 50, windowMs: 1_000 }],
		})
	})

	it("allows the hit that reaches max and denies the next inside the window", () => {
		const atMax = applyRateLimit([bucket({ current: { count: 4, windowStartedAt: 50 } })], 80)
		expect(atMax).toEqual({
			allowed: true,
			next: [{ key: "email", count: 5, windowStartedAt: 50, windowMs: 1_000 }],
		})

		expect(applyRateLimit([bucket({ current: { count: 5, windowStartedAt: 50 } })], 90)).toEqual({
			allowed: false,
			next: [{ key: "email", count: 5, windowStartedAt: 50, windowMs: 1_000 }],
		})
	})

	it("keeps count and window start when a bucket is denied", () => {
		expect(
			applyRateLimit([bucket({ max: 2, current: { count: 2, windowStartedAt: 50 } })], 90),
		).toEqual({
			allowed: false,
			next: [{ key: "email", count: 2, windowStartedAt: 50, windowMs: 1_000 }],
		})
	})

	it("resets at the exact window end and stays closed one millisecond earlier", () => {
		const current = { count: 2, windowStartedAt: 1_000 }
		expect(applyRateLimit([bucket({ max: 2, windowMs: 500, current })], 1_500)).toEqual({
			allowed: true,
			next: [{ key: "email", count: 1, windowStartedAt: 1_500, windowMs: 500 }],
		})
		expect(applyRateLimit([bucket({ max: 2, windowMs: 500, current })], 1_499)).toEqual({
			allowed: false,
			next: [{ key: "email", count: 2, windowStartedAt: 1_000, windowMs: 500 }],
		})
	})

	it("increments a sibling that is under its max when another bucket is full", () => {
		expect(
			applyRateLimit(
				[
					bucket({
						key: "email",
						max: 1,
						current: { count: 1, windowStartedAt: 900 },
					}),
					bucket({
						key: "client",
						max: 5,
						current: { count: 2, windowStartedAt: 900 },
					}),
				],
				1_000,
			),
		).toEqual({
			allowed: false,
			next: [
				{ key: "email", count: 1, windowStartedAt: 900, windowMs: 1_000 },
				{ key: "client", count: 3, windowStartedAt: 900, windowMs: 1_000 },
			],
		})
	})

	it("resets an expired bucket when another bucket is full", () => {
		expect(
			applyRateLimit(
				[
					bucket({
						key: "email",
						windowMs: 1_000,
						max: 2,
						current: { count: 9, windowStartedAt: 0 },
					}),
					bucket({
						key: "client",
						windowMs: 1_000,
						max: 2,
						current: { count: 2, windowStartedAt: 990 },
					}),
				],
				1_000,
			),
		).toEqual({
			allowed: false,
			next: [
				{ key: "email", count: 1, windowStartedAt: 1_000, windowMs: 1_000 },
				{ key: "client", count: 2, windowStartedAt: 990, windowMs: 1_000 },
			],
		})
	})

	it("judges each bucket with its own window and max", () => {
		expect(
			applyRateLimit(
				[
					bucket({
						key: "email",
						windowMs: 100,
						max: 5,
						current: { count: 4, windowStartedAt: 0 },
					}),
					bucket({
						key: "client",
						windowMs: 1_000,
						max: 5,
						current: { count: 1, windowStartedAt: 140 },
					}),
				],
				150,
			),
		).toEqual({
			allowed: true,
			next: [
				{ key: "email", count: 1, windowStartedAt: 150, windowMs: 100 },
				{ key: "client", count: 2, windowStartedAt: 140, windowMs: 1_000 },
			],
		})
	})

	it("allows the first hit and denies the second when max is 1", () => {
		expect(applyRateLimit([bucket({ max: 1, current: null })], 10)).toEqual({
			allowed: true,
			next: [{ key: "email", count: 1, windowStartedAt: 10, windowMs: 1_000 }],
		})
		expect(
			applyRateLimit([bucket({ max: 1, current: { count: 1, windowStartedAt: 10 } })], 20),
		).toEqual({
			allowed: false,
			next: [{ key: "email", count: 1, windowStartedAt: 10, windowMs: 1_000 }],
		})
	})

	it("allows an empty bucket list", () => {
		expect(applyRateLimit([], 10)).toEqual({ allowed: true, next: [] })
	})

	it("throws when the window or max cannot limit", () => {
		expect(() => applyRateLimit([bucket({ windowMs: 0, current: null })], 10)).toThrow()
		expect(() => applyRateLimit([bucket({ windowMs: -1, current: null })], 10)).toThrow()
		expect(() => applyRateLimit([bucket({ max: 0, current: null })], 10)).toThrow()
		expect(() => applyRateLimit([bucket({ max: -1, current: null })], 10)).toThrow()
	})
})
