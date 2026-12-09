import { resolve } from "$app/paths"

const profile = {
	href: resolve("/(app)/settings/profile"),
	label: "Profile",
	segment: "profile",
} as const

const security = {
	href: resolve("/(app)/settings/security"),
	label: "Security",
	segment: "security",
} as const

const billing = {
	href: resolve("/(app)/settings/billing"),
	label: "Billing",
	segment: "billing",
} as const

export type SettingsSectionSegment =
	typeof profile.segment | typeof security.segment | typeof billing.segment

export function settingsSectionLinks(showBilling: boolean) {
	return showBilling ? [profile, security, billing] : [profile, security]
}
