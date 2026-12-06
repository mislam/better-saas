import { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from "$app/env/private"

import { googleSocialProviderConfig, isGoogleSignInEnabled } from "./google-provider.ts"

const googleProvider = googleSocialProviderConfig(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET)

export type AuthSignInUiOptions = {
	google: boolean
}

export function authSignInUiOptions(): AuthSignInUiOptions {
	return {
		google: isGoogleSignInEnabled(googleProvider),
	}
}
