import { requireAdmin } from "#lib/server/auth/access.ts"

import type { LayoutServerLoad } from "./$types"

export const load: LayoutServerLoad = (event) => {
	return { user: requireAdmin(event) }
}
