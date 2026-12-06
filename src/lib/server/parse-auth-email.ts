import { authEmailIssue } from "#lib/auth-email.ts"

import { normalizeAuthEmail } from "./normalize-auth-email.ts"

export function parseAuthEmail(raw: string): { email: string } | { message: string } {
	const issue = authEmailIssue(raw)
	if (issue) return { message: issue }
	return { email: normalizeAuthEmail(raw) }
}
