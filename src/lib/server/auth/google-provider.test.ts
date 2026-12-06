import { describe, expect, it } from "vitest"

import { googleSocialProviderConfig, isGoogleSignInEnabled } from "./google-provider.ts"

describe("googleSocialProviderConfig", () => {
	it("returns config when both values are set", () => {
		expect(googleSocialProviderConfig("id", "secret")).toEqual({
			clientId: "id",
			clientSecret: "secret",
		})
	})

	it("returns undefined when both are omitted", () => {
		expect(googleSocialProviderConfig(undefined, undefined)).toBeUndefined()
	})

	it("throws when only one value is set", () => {
		expect(() => googleSocialProviderConfig("id", undefined)).toThrow(
			"GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must both be set or both omitted",
		)
		expect(() => googleSocialProviderConfig(undefined, "secret")).toThrow(
			"GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must both be set or both omitted",
		)
	})
})

describe("isGoogleSignInEnabled", () => {
	it("is true only when config exists", () => {
		expect(isGoogleSignInEnabled(undefined)).toBe(false)
		expect(isGoogleSignInEnabled({ clientId: "id", clientSecret: "secret" })).toBe(true)
	})
})
