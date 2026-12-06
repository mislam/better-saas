import { homePath } from "#lib/server/auth/access.ts"

import type { LayoutServerLoad } from "./$types"

type AccountHref = "/login" | "/signup" | "/dashboard" | "/admin"

export const load: LayoutServerLoad = (event) => {
	const user = event.locals.user
	if (!user) {
		return {
			account: { label: "Log in", href: "/login" satisfies AccountHref },
			start: { label: "Get started", href: "/signup" satisfies AccountHref },
		}
	}

	const href = homePath(user)
	return {
		account: { label: "Dashboard", href },
		start: { label: "Get started", href },
	}
}
