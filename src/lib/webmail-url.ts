const providers: { domains: string[]; url: string; label: string }[] = [
	{ domains: ["gmail.com", "googlemail.com"], url: "https://mail.google.com", label: "Gmail" },
	{
		domains: ["outlook.com", "hotmail.com", "live.com"],
		url: "https://outlook.live.com",
		label: "Outlook",
	},
	{ domains: ["yahoo.com", "ymail.com"], url: "https://mail.yahoo.com", label: "Yahoo Mail" },
	{
		domains: ["icloud.com", "me.com", "mac.com"],
		url: "https://www.icloud.com/mail",
		label: "iCloud",
	},
]

export function webmailInbox(email: string): { url: string; label: string } | null {
	const domain = email.trim().split("@")[1]?.toLowerCase()
	if (!domain) return null
	for (const provider of providers) {
		if (provider.domains.includes(domain)) {
			return { url: provider.url, label: provider.label }
		}
	}
	return null
}
