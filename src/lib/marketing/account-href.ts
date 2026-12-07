import { resolve } from "$app/paths"

export function accountHref(href: string) {
	if (href === "/admin") return resolve("/admin")
	if (href === "/home") return resolve("/(app)/home")
	if (href === "/onboarding") return resolve("/onboarding")
	if (href === "/signup") return resolve("/(auth)/signup")
	return resolve("/(auth)/login")
}
