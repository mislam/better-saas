import { describe, expect, it } from "vitest"

import {
	isPasswordRuleFormMessage,
	passwordRuleMessage,
	passwordRuleStatuses,
	unmetPasswordRules,
} from "./password.ts"

describe("password rules", () => {
	it("lists every unmet rule for an empty password", () => {
		expect(unmetPasswordRules("")).toEqual([
			"at least 8 characters",
			"upper and lowercase letters",
			"a number (0-9)",
		])
	})

	it("reports met state for each rule", () => {
		expect(passwordRuleStatuses("Abcdefg1")).toEqual([
			{ label: "at least 8 characters", met: true },
			{ label: "upper and lowercase letters", met: true },
			{ label: "a number (0-9)", met: true },
		])
		expect(passwordRuleStatuses("abc").map((rule) => rule.met)).toEqual([false, false, false])
	})

	it("drops a rule once the password meets it", () => {
		expect(unmetPasswordRules("abcdefgh")).toEqual([
			"upper and lowercase letters",
			"a number (0-9)",
		])
		expect(unmetPasswordRules("Abcdefgh")).toEqual(["a number (0-9)"])
		expect(unmetPasswordRules("abc1")).toEqual([
			"at least 8 characters",
			"upper and lowercase letters",
		])
	})

	it("accepts a password that meets every rule", () => {
		expect(unmetPasswordRules("Abcdefg1")).toEqual([])
		expect(passwordRuleMessage("Abcdefg1")).toBeNull()
	})

	it("detects password-rule form messages", () => {
		expect(isPasswordRuleFormMessage("Password must contain a number (0-9).")).toBe(true)
		expect(isPasswordRuleFormMessage("Registration failed")).toBe(false)
	})

	it("names the rules that still fail", () => {
		expect(passwordRuleMessage("abc")).toBe(
			"Password must contain at least 8 characters, upper and lowercase letters, and a number (0-9).",
		)
		expect(passwordRuleMessage("abcdefgh")).toBe(
			"Password must contain upper and lowercase letters, and a number (0-9).",
		)
	})
})
