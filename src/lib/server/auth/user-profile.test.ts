import type { BetterAuthOptions } from "better-auth"
import { APIError } from "better-auth/api"
import { parseUserInput } from "better-auth/db"
import { describe, expect, it } from "vitest"

import { authUserProfileField } from "./user-profile.ts"

const authOptions = {
	user: { additionalFields: { profile: authUserProfileField } },
} satisfies BetterAuthOptions

describe("authUserProfileField", () => {
	it("keeps profile server-only and empty on a new account", () => {
		expect(authUserProfileField.input).toBe(false)
		expect(authUserProfileField.defaultValue).toEqual({})
	})

	it("ignores a client profile on sign-up and uses the default", () => {
		expect(parseUserInput(authOptions, { profile: { name: "Ada" } }, "create")).toEqual({
			profile: {},
		})
		expect(parseUserInput(authOptions, {}, "create")).toEqual({ profile: {} })
	})

	it("rejects profile on update", () => {
		expect(() => parseUserInput(authOptions, { profile: { name: "Ada" } }, "update")).toThrow(
			APIError,
		)
	})
})
