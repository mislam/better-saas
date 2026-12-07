import LayoutDashboardIcon from "@lucide/svelte/icons/layout-dashboard"

import { isPlatformAdmin } from "#lib/auth/platform-admin.ts"

export type AppUser = { name: string; email: string; role: string }

/** One home item. Customers open `/dashboard`. A platform admin opens `/admin`. */
export function appNavItems(user: { role?: string | null }) {
	return [
		{
			href: isPlatformAdmin(user) ? ("/admin" as const) : ("/(app)/dashboard" as const),
			label: "Dashboard",
			icon: LayoutDashboardIcon,
		},
	]
}
