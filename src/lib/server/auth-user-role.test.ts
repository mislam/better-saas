import type { BetterAuthOptions } from "better-auth"
import { APIError } from "better-auth/api"
import { parseUserInput } from "better-auth/db"
import { describe, expect, it } from "vitest"

import { authUserRoleField } from "./auth-user-role.ts"

const authOptions = {
	user: { additionalFields: { role: authUserRoleField } },
} satisfies BetterAuthOptions

describe("authUserRoleField", () => {
	it("keeps role server-only with a user default", () => {
		expect(authUserRoleField.input).toBe(false)
		expect(authUserRoleField.defaultValue).toBe("user")
	})

	it("ignores a client role on sign-up and uses the default", () => {
		expect(parseUserInput(authOptions, { role: "admin" }, "create")).toEqual({ role: "user" })
		expect(parseUserInput(authOptions, {}, "create")).toEqual({ role: "user" })
	})

	it("rejects role on profile update", () => {
		expect(() => parseUserInput(authOptions, { role: "admin" }, "update")).toThrow(APIError)
	})
})
