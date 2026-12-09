import { canOpenBillingSettings } from "#lib/server/billing/settings-access.ts"

import type { LayoutServerLoad } from "./$types"

export const load: LayoutServerLoad = (event) => {
	return {
		billing: canOpenBillingSettings(event.locals.user, event.locals.session),
	}
}
