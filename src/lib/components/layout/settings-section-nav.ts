import { resolve } from "$app/paths"

export const settingsSectionLinks = [
	{ href: resolve("/(app)/settings/profile"), label: "Profile", segment: "profile" },
	{ href: resolve("/(app)/settings/security"), label: "Security", segment: "security" },
] as const
