import { readFileSync } from "node:fs"
import { join } from "node:path"

import { describe, expect, it } from "vitest"

import { createInitialAppearanceScript, isAppearancePreference, resolvedIsLight } from "./init.js"

describe("appearance init", () => {
	it("validates stored preferences", () => {
		expect(isAppearancePreference("light")).toBe(true)
		expect(isAppearancePreference("dark")).toBe(true)
		expect(isAppearancePreference("system")).toBe(true)
		expect(isAppearancePreference("")).toBe(false)
		expect(isAppearancePreference(null)).toBe(false)
	})

	it("resolves light and dark", () => {
		expect(resolvedIsLight("light", false)).toBe(true)
		expect(resolvedIsLight("dark", true)).toBe(false)
		expect(resolvedIsLight("system", true)).toBe(true)
		expect(resolvedIsLight("system", false)).toBe(false)
	})

	it("emits a single-line initial script", () => {
		const script = createInitialAppearanceScript()
		expect(script).not.toMatch(/\n/)
		expect(script).toContain('"appearance"')
	})

	it("matches the blocking script in app.html", () => {
		const html = readFileSync(join(process.cwd(), "src/app.html"), "utf8")
		const script = createInitialAppearanceScript()
		expect(html).toContain(`<script>${script}</script>`)
	})
})
