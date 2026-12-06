/** Keep in sync with `emailAndPassword.minPasswordLength` in `src/lib/server/auth/index.ts`. */
export const AUTH_MIN_PASSWORD_LENGTH = 8

const rules = [
	{
		label: `at least ${AUTH_MIN_PASSWORD_LENGTH} characters`,
		met: (value: string) => value.length >= AUTH_MIN_PASSWORD_LENGTH,
	},
	{
		label: "upper and lowercase letters",
		met: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value),
	},
	{ label: "a number (0-9)", met: (value: string) => /\d/.test(value) },
] as const

export function unmetPasswordRules(value: string): string[] {
	return rules.filter((rule) => !rule.met(value)).map((rule) => rule.label)
}

export function passwordRuleStatuses(value: string): { label: string; met: boolean }[] {
	return rules.map((rule) => ({ label: rule.label, met: rule.met(value) }))
}

export function passwordRuleMessage(value: string): string | null {
	const unmet = unmetPasswordRules(value)
	if (unmet.length === 0) return null
	if (unmet.length === 1) return `Password must contain ${unmet[0]}.`
	const last = unmet.at(-1)!
	const rest = unmet.slice(0, -1).join(", ")
	return `Password must contain ${rest}, and ${last}.`
}

export function isPasswordRuleFormMessage(message: string): boolean {
	return message.startsWith("Password must contain ")
}
