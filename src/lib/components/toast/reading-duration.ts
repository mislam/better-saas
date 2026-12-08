/** Silent reading speed for short UI messages (words per minute). */
export const DEFAULT_TOAST_READING_WPM = 225

const minVisibleMs = 3_000
const maxVisibleMs = 12_000

export function toastVisibleDurationMs(
	message: string,
	wpm: number = DEFAULT_TOAST_READING_WPM,
): number {
	const words = message.trim().split(/\s+/).filter(Boolean).length
	const safeWords = Math.max(words, 1)
	const rawMs = (safeWords / wpm) * 60_000
	return Math.round(Math.min(maxVisibleMs, Math.max(minVisibleMs, rawMs)))
}
