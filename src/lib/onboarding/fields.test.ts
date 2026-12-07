import { describe, expect, it } from "vitest"

import { onboardingFields } from "../app.ts"
import {
	accountNameFromAnswers,
	duplicateFieldKeys,
	onboardingComplete,
	type OnboardingField,
	parseOnboardingForm,
} from "./fields.ts"

const nameAndCompany = [
	{ name: "name", label: "Name", type: "text" },
	{ name: "company", label: "Company", type: "text", required: false },
] as const satisfies readonly OnboardingField[]

const firstAndLast = [
	{ name: "first", label: "First name", type: "text" },
	{ name: "last", label: "Last name", type: "text" },
	{ name: "size", label: "Team size", type: "list", values: ["Just me", "2–10"] },
] as const satisfies readonly OnboardingField[]

const teamSize = [
	{ name: "size", label: "Team size", type: "list", values: ["Just me", "2–10"], required: false },
] as const satisfies readonly OnboardingField[]

const shippedSource = onboardingFields.flatMap((field) =>
	field.type === "list" ? [field.values[0]] : [],
)[0]

function form(entries: Record<string, string>): FormData {
	const data = new FormData()
	for (const [key, value] of Object.entries(entries)) data.set(key, value)
	return data
}

describe("onboardingFields", () => {
	it("stores a short name for each question", () => {
		expect(onboardingFields.map((field) => field.name)).toEqual(["name", "source"])
		expect(duplicateFieldKeys()).toEqual([])
		expect(
			duplicateFieldKeys([
				{ name: "name", label: "Name", type: "text" },
				{ name: "name", label: "Name again", type: "text" },
			]),
		).toEqual(["name"])
	})
})

describe("parseOnboardingForm", () => {
	it("keeps a required name and drops unknown fields", () => {
		expect(
			parseOnboardingForm(form({ name: " Ada ", source: shippedSource, extra: "nope" })),
		).toEqual({
			answers: { name: "Ada", source: shippedSource },
		})
	})

	it("requires a name", () => {
		expect(parseOnboardingForm(form({ name: "  ", source: shippedSource }))).toEqual({
			errors: { name: "Required." },
		})
	})

	it("rejects text over 200 characters", () => {
		expect(parseOnboardingForm(form({ name: "a".repeat(201), source: shippedSource }))).toEqual({
			errors: { name: "Use 200 characters or fewer." },
		})
	})

	it("omits a blank optional answer", () => {
		expect(parseOnboardingForm(form({ name: "Ada", company: "  " }), nameAndCompany)).toEqual({
			answers: { name: "Ada" },
		})
	})

	it("stores a list value and rejects anything else", () => {
		expect(parseOnboardingForm(form({ size: "Just me" }), teamSize)).toEqual({
			answers: { size: "Just me" },
		})
		expect(parseOnboardingForm(form({ size: "100" }), teamSize)).toEqual({
			errors: { size: "Choose an option." },
		})
	})

	it("omits an unanswered optional list", () => {
		expect(parseOnboardingForm(form({ size: "" }), teamSize)).toEqual({ answers: {} })
	})
})

describe("onboardingComplete", () => {
	it("requires the shipped name and source", () => {
		expect(onboardingComplete({})).toBe(false)
		expect(onboardingComplete({ name: "Ada" })).toBe(false)
		expect(onboardingComplete({ name: "Ada", source: shippedSource })).toBe(true)
	})

	it("allows a missing optional answer", () => {
		expect(onboardingComplete({ name: "Ada" }, nameAndCompany)).toBe(true)
	})

	it("treats a list value that is no longer offered as unanswered", () => {
		expect(onboardingComplete({ size: "100" }, firstAndLast)).toBe(false)
		expect(
			onboardingComplete({ first: "Ada", last: "Lovelace", size: "Just me" }, firstAndLast),
		).toBe(true)
	})
})

describe("accountNameFromAnswers", () => {
	it("uses the name answer when that question exists", () => {
		expect(accountNameFromAnswers({ name: "Ada", company: "Acme" }, nameAndCompany)).toBe("Ada")
		expect(accountNameFromAnswers({ company: "Acme" }, nameAndCompany)).toBe("")
	})

	it("joins text answers when there is no name question", () => {
		expect(
			accountNameFromAnswers({ first: "Ada", last: "Lovelace", size: "Just me" }, firstAndLast),
		).toBe("Ada Lovelace")
	})
})
