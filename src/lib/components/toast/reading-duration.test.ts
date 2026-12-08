import { describe, expect, it } from "vitest"

import { DEFAULT_TOAST_READING_WPM, toastVisibleDurationMs } from "./reading-duration.ts"

describe("toastVisibleDurationMs", () => {
	it("uses at least the minimum duration", () => {
		expect(toastVisibleDurationMs("OK")).toBe(3_000)
	})

	it("scales with word count at the default wpm", () => {
		const twelveWords = "one two three four five six seven eight nine ten eleven twelve"
		const ms = toastVisibleDurationMs(twelveWords, DEFAULT_TOAST_READING_WPM)
		expect(ms).toBe(3_200)
	})

	it("caps at the maximum duration", () => {
		const long = Array.from({ length: 80 }, () => "word").join(" ")
		expect(toastVisibleDurationMs(long)).toBe(12_000)
	})
})
