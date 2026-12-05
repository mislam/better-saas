import { MediaQuery } from "svelte/reactivity"

import {
	APPEARANCE_STORAGE_KEY,
	type AppearancePreference,
	applyAppearanceToDocument,
	readStoredAppearance,
	resolvedIsLight,
	withoutTransition,
} from "./init.js"

const browser = typeof window !== "undefined"

let preference = $state<AppearancePreference>("system")
let syncStarted = false

const systemPrefersLight =
	typeof window !== "undefined"
		? new MediaQuery("prefers-color-scheme: light")
		: ({ current: false } as { current: boolean })

const isLight = $derived(resolvedIsLight(preference, systemPrefersLight.current))

export const appearancePreference = {
	get current(): AppearancePreference {
		return preference
	},
}

export function startAppearanceSync(): void {
	if (syncStarted) return
	syncStarted = true

	if (browser) preference = readStoredAppearance()

	$effect(() => {
		if (!browser) return

		const light = isLight

		try {
			localStorage.setItem(APPEARANCE_STORAGE_KEY, preference)
		} catch {
			/* storage unavailable */
		}

		withoutTransition(() => applyAppearanceToDocument(light))
	})
}

export function setAppearance(next: "light" | "dark"): void {
	preference = next
}

export function resetAppearance(): void {
	preference = "system"
}
