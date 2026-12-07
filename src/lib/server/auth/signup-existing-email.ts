import { APIError } from "better-auth/api"

/** When sign-in is attempted for an email that already has an account during sign-up. */
export type ExistingEmailSignUpOutcome =
	{ kind: "verify-first" } | { kind: "check-inbox" } | { kind: "failed" }

export function existingEmailSignUpOutcome(error: unknown): ExistingEmailSignUpOutcome {
	if (!(error instanceof APIError)) return { kind: "failed" }
	if (error.statusCode === 403) return { kind: "verify-first" }
	if (error.statusCode === 401) return { kind: "check-inbox" }
	return { kind: "failed" }
}

export type SignInMethod = {
	providerId: string
	hasPassword: boolean
}

/** Which note to email after a duplicate sign-up that did not sign the user in. */
export function duplicateSignUpNotice(methods: SignInMethod[]): "google" | null {
	const hasPassword = methods.some(
		(method) => method.providerId === "credential" && method.hasPassword,
	)
	if (hasPassword) return null
	if (methods.some((method) => method.providerId === "google")) return "google"
	return null
}
