import { describe, expect, it } from "vitest"

import { settingsSectionLinks } from "./settings-section-nav.ts"

describe("settingsSectionLinks", () => {
	it("omits billing when Stripe is unconfigured", () => {
		const links = settingsSectionLinks(false)
		expect(links.map((link) => link.segment)).toEqual(["profile", "security"])
	})

	it("includes billing when Stripe is configured", () => {
		const links = settingsSectionLinks(true)
		expect(links.map((link) => link.segment)).toEqual(["profile", "security", "billing"])
	})
})
