import { describe, expect, it } from "vitest"

import { isCredentialPasswordSubmit } from "./credential-form-action.ts"

function action(search: string): URL {
	return new URL(`http://localhost/login${search}`)
}

describe("isCredentialPasswordSubmit", () => {
	it("cancels a post with no action", () => {
		expect(isCredentialPasswordSubmit(action(""))).toBe(false)
	})

	it("sends sign-in", () => {
		expect(isCredentialPasswordSubmit(action("?/signIn"))).toBe(true)
	})

	it("sends sign-up", () => {
		expect(isCredentialPasswordSubmit(action("?/signUp"))).toBe(true)
	})
})
