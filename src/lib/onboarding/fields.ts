import { onboardingFields } from "#lib/app.ts"

const textMaxLength = 200
const listError = "Choose an option."

export type OnboardingAnswers = Record<string, string>

type OnboardingFieldBase = {
	name: string
	label: string
	required?: boolean
}

export type OnboardingField =
	| (OnboardingFieldBase & { type: "text" })
	| (OnboardingFieldBase & { type: "list"; values: readonly string[] })

export function duplicateFieldKeys(
	fields: readonly OnboardingField[] = onboardingFields,
): string[] {
	const seen = new Set<string>()
	const duplicates = new Set<string>()
	for (const field of fields) {
		if (seen.has(field.name)) duplicates.add(field.name)
		seen.add(field.name)
	}
	return [...duplicates]
}

function isRequired(field: OnboardingField): boolean {
	return field.required !== false
}

function readFormValue(formData: FormData, key: string): string {
	const value = formData.get(key)
	return typeof value === "string" ? value.trim() : ""
}

export function parseOnboardingForm(
	formData: FormData,
	fields: readonly OnboardingField[] = onboardingFields,
): { answers: OnboardingAnswers } | { errors: Record<string, string> } {
	const answers: OnboardingAnswers = {}
	const errors: Record<string, string> = {}

	for (const field of fields) {
		const key = field.name
		const value = readFormValue(formData, key)
		if (field.type === "text") {
			if (value.length > textMaxLength) {
				errors[key] = "Use 200 characters or fewer."
			} else if (value.length === 0) {
				if (isRequired(field)) errors[key] = "Required."
			} else {
				answers[key] = value
			}
			continue
		}
		if (value.length === 0) {
			if (isRequired(field)) errors[key] = listError
			continue
		}
		if (!field.values.includes(value)) {
			errors[key] = listError
			continue
		}
		answers[key] = value
	}

	if (Object.keys(errors).length > 0) return { errors }
	return { answers }
}

export function onboardingComplete(
	answers: OnboardingAnswers,
	fields: readonly OnboardingField[] = onboardingFields,
): boolean {
	return fields.every((field) => {
		if (!isRequired(field)) return true
		const value = (answers[field.name] ?? "").trim()
		if (field.type === "text") return value.length > 0 && value.length <= textMaxLength
		return field.values.includes(value)
	})
}

export function accountNameFromAnswers(
	answers: OnboardingAnswers,
	fields: readonly OnboardingField[] = onboardingFields,
): string {
	const named = fields.some((field) => field.type === "text" && field.name === "name")
	if (named) return (answers.name ?? "").trim()
	return fields
		.filter((field) => field.type === "text")
		.map((field) => (answers[field.name] ?? "").trim())
		.filter((value) => value.length > 0)
		.join(" ")
}
