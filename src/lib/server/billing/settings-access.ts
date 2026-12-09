import { isPlatformAdmin } from "#lib/auth/platform-admin.ts"

import { isBillingEnabled } from "./config.ts"
import { isImpersonatedSession } from "./impersonation.ts"

/** Settings → Billing is for customers. Platform admins only see it while impersonating. */
export function canOpenBillingSettings(
	user: { role?: string | null } | null | undefined,
	session: Parameters<typeof isImpersonatedSession>[0],
): boolean {
	if (!isBillingEnabled()) return false
	if (isImpersonatedSession(session)) return true
	if (user && isPlatformAdmin(user)) return false
	return true
}
