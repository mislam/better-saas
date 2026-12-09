import type { Session } from "better-auth"

export function isImpersonatedSession(session: Session | undefined): boolean {
	if (!session) return false
	const impersonatedBy = (session as Session & { impersonatedBy?: string | null }).impersonatedBy
	return Boolean(impersonatedBy)
}
