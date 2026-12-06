export type GoogleSocialProviderConfig = {
	clientId: string
	clientSecret: string
}

export function googleSocialProviderConfig(
	clientId: string | undefined,
	clientSecret: string | undefined,
): GoogleSocialProviderConfig | undefined {
	if (clientId && clientSecret) {
		return { clientId, clientSecret }
	}
	if (clientId || clientSecret) {
		throw new Error("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must both be set or both omitted")
	}
	return undefined
}

export function isGoogleSignInEnabled(config: GoogleSocialProviderConfig | undefined): boolean {
	return config !== undefined
}
