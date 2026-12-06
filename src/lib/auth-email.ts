import * as z from "zod"

/** Same check Better Auth runs before sign-up and sign-in. */
const authEmailSchema = z.email()

export function authEmailIssue(value: string): string | null {
	const trimmed = value.trim()
	if (!trimmed) return "Enter your email."
	if (!authEmailSchema.safeParse(trimmed).success) return "Enter a valid email address."
	return null
}

export function isValidAuthEmail(value: string): boolean {
	return authEmailIssue(value) === null
}
