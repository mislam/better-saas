import { resolve } from "$app/paths"

export function accountHref(href: string) {
	if (href === "/admin") return resolve("/admin")
	if (href === "/dashboard") return resolve("/(app)/dashboard")
	if (href === "/onboarding") return resolve("/onboarding")
	if (href === "/signup") return resolve("/(auth)/signup")
	return resolve("/(auth)/login")
}
