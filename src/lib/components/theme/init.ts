export const APPEARANCE_STORAGE_KEY = "appearance"

export type AppearancePreference = "light" | "dark" | "system"

const preferences = new Set<string>(["light", "dark", "system"])

export function isAppearancePreference(value: string | null): value is AppearancePreference {
	return value !== null && preferences.has(value)
}

export function resolvedIsLight(
	preference: AppearancePreference,
	systemPrefersLight: boolean,
): boolean {
	return preference === "light" || (preference === "system" && systemPrefersLight)
}

export function applyAppearanceToDocument(
	isLight: boolean,
	root: HTMLElement = document.documentElement,
): void {
	if (isLight) root.classList.remove("dark")
	else root.classList.add("dark")
	root.style.colorScheme = isLight ? "light" : "dark"
}

export function readStoredAppearance(
	storageKey = APPEARANCE_STORAGE_KEY,
	storage: Pick<Storage, "getItem"> = localStorage,
): AppearancePreference {
	try {
		const stored = storage.getItem(storageKey)
		return isAppearancePreference(stored) ? stored : "system"
	} catch {
		return "system"
	}
}

/** Runs before paint; keep `createInitialAppearanceScript` in sync. */
export function setInitialAppearance(storageKey = APPEARANCE_STORAGE_KEY): void {
	const preference = readStoredAppearance(storageKey)
	const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches
	applyAppearanceToDocument(resolvedIsLight(preference, systemPrefersLight))
}

/** One-line blocking script for `app.html`. */
export function createInitialAppearanceScript(storageKey = APPEARANCE_STORAGE_KEY): string {
	const key = JSON.stringify(storageKey)
	return `!function(){try{var p=localStorage.getItem(${key});"light"!==p&&"dark"!==p&&"system"!==p&&(p="system");var l="light"===p||"system"===p&&matchMedia("(prefers-color-scheme: light)").matches,r=document.documentElement;l?r.classList.remove("dark"):r.classList.add("dark"),r.style.colorScheme=l?"light":"dark"}catch{}}()`
}

/** Sliding indicators; excluded from `withoutTransition` so motion survives theme sync. */
export const appearanceIndicatorAttribute = "data-appearance-indicator"
export const settingsTabIndicatorAttribute = "data-settings-tab-indicator"

export function withoutTransition(update: () => void): void {
	const style = document.createElement("style")
	const motionIndicators = [appearanceIndicatorAttribute, settingsTabIndicatorAttribute]
		.map((attribute) => `[${attribute}]`)
		.join(",")
	style.appendChild(
		document.createTextNode(`*:not(${motionIndicators}){transition:none!important}`),
	)
	document.head.appendChild(style)
	update()
	void document.documentElement.offsetHeight
	document.head.removeChild(style)
}
