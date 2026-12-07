import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { betterAuth } from "better-auth/minimal"
import { sveltekitCookies } from "better-auth/svelte-kit"

import { AUTH_MIN_PASSWORD_LENGTH } from "#lib/auth/password.ts"
import { authUserProfileField } from "#lib/server/auth/user-profile.ts"
import { authUserRoleField } from "#lib/server/auth/user-role.ts"
import { db } from "#lib/server/db/index.ts"
import { sendEmail } from "#lib/server/email/send-email.ts"
import { resetPasswordEmail, verificationEmail } from "#lib/server/email/templates.ts"
import {
	APP_URL,
	BETTER_AUTH_SECRET,
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET,
} from "$app/env/private"
import { getRequestEvent } from "$app/server"

import { googleSocialProviderConfig } from "./google-provider.ts"

const googleProvider = googleSocialProviderConfig(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET)

export const auth = betterAuth({
	baseURL: APP_URL,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: "pg" }),
	emailVerification: {
		sendOnSignUp: true,
		// Repeat sign-in sends from the app, at most once per address per hour.
		sendOnSignIn: false,
		autoSignInAfterVerification: true,
		sendVerificationEmail: ({ user, url }) => {
			const message = verificationEmail(url)
			sendEmail({ to: user.email, ...message })
			return Promise.resolve()
		},
	},
	user: {
		additionalFields: {
			role: authUserRoleField,
			profile: authUserProfileField,
		},
	},
	...(googleProvider
		? {
				socialProviders: {
					google: googleProvider,
				},
			}
		: {}),
	emailAndPassword: {
		enabled: true,
		minPasswordLength: AUTH_MIN_PASSWORD_LENGTH,
		requireEmailVerification: true,
		customSyntheticUser: ({ coreFields, additionalFields, id }) => ({
			...coreFields,
			...additionalFields,
			role: "user",
			profile: {},
			id,
		}),
		sendResetPassword: ({ user, url }) => {
			const message = resetPasswordEmail(url)
			sendEmail({ to: user.email, ...message })
			return Promise.resolve()
		},
	},
	plugins: [
		sveltekitCookies(getRequestEvent), // make sure this is the last plugin in the array
	],
})
