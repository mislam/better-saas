import HomeIcon from "@lucide/svelte/icons/home"

import { isPlatformAdmin } from "#lib/auth/platform-admin.ts"

export type AppUser = { name: string; email: string; role: string }

/** One home item. Customers open `/home`. A platform admin opens `/admin`. */
export function appNavItems(user: { role?: string | null }) {
	return [
		{
			href: isPlatformAdmin(user) ? ("/admin" as const) : ("/(app)/home" as const),
			label: "Home",
			icon: HomeIcon,
		},
	]
}
