import { describe, expect, it } from "vitest"

import { appName } from "#lib/app.ts"

import { fromHeader } from "./from-header.ts"

describe("fromHeader", () => {
	it("pairs the app name with a bare address", () => {
		expect(fromHeader("no-reply@localhost")).toBe(`${appName} <no-reply@localhost>`)
	})

	it("drops a display name written in the env value", () => {
		expect(fromHeader("Other Name <no-reply@localhost>")).toBe(`${appName} <no-reply@localhost>`)
	})
})
