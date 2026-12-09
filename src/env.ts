import { defineEnvVars } from "@sveltejs/kit/env"

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: "PostgreSQL connection URL (Drizzle and the Neon Pool).",
		schema: (value) => {
			if (!value) throw new Error("DATABASE_URL is not set")
			if (!/^postgres(ql)?:\/\//.test(value)) {
				throw new Error("DATABASE_URL must be a PostgreSQL connection URL")
			}
			return value
		},
	},
	APP_URL: {
		description:
			"The app's public base URL. Must match the browser origin (Better Auth cookies / CSRF), e.g. `http://localhost:5173`.",
		schema: (value) => {
			if (!value) throw new Error("APP_URL is not set")
			try {
				new URL(value)
			} catch {
				throw new Error("APP_URL must be a valid URL")
			}
			return value
		},
	},
	BETTER_AUTH_SECRET: {
		description:
			"Secret for Better Auth encryption and signing. At least 32 characters. Run `bun auth:secret --write` for a 64-character value. See [Better Auth installation](https://www.better-auth.com/docs/installation).",
		schema: (value) => {
			if (!value) throw new Error("BETTER_AUTH_SECRET is not set")
			if (value.length < 32) {
				throw new Error(
					"BETTER_AUTH_SECRET must be at least 32 characters (run: bun auth:secret --write)",
				)
			}
			return value
		},
	},
	EMAIL_FROM: {
		description:
			"Mailbox address for outbound mail. The inbox display name is `appName` in `src/lib/app.ts`. In production the address must be on a domain verified in Resend.",
		schema: (value) => {
			if (!value) throw new Error("EMAIL_FROM is not set")
			return value
		},
	},
	RESEND_API_KEY: {
		description:
			"Resend API key. When set, mail is sent through Resend. Leave empty locally to use SMTP.",
		schema: (value) => value || undefined,
	},
	SMTP_HOST: {
		description:
			"SMTP host. Local Mailpit is localhost. Leave unset in production when RESEND_API_KEY is set.",
		schema: (value) => value || undefined,
	},
	SMTP_PORT: {
		description:
			"SMTP port. Mailpit uses 1025. Defaults to 1025 when SMTP_HOST is set and this is empty.",
		schema: (value) => {
			if (!value) return undefined
			const port = Number(value)
			if (!Number.isInteger(port) || port < 1 || port > 65535) {
				throw new Error("SMTP_PORT must be an integer from 1 to 65535")
			}
			return port
		},
	},
	GOOGLE_CLIENT_ID: {
		description:
			"Google OAuth client ID for Sign in with Google. Set together with GOOGLE_CLIENT_SECRET; leave both empty to hide Google sign-in.",
		schema: (value) => value || undefined,
	},
	GOOGLE_CLIENT_SECRET: {
		description: "Google OAuth client secret. Pair with GOOGLE_CLIENT_ID.",
		schema: (value) => value || undefined,
	},
	STRIPE_SECRET_KEY: {
		description:
			"Stripe secret API key (test or live). Leave unset to hide billing. Pair price env vars from `src/lib/app.ts`.",
		schema: (value) => value || undefined,
	},
	STRIPE_WEBHOOK_SECRET: {
		description:
			"Stripe webhook signing secret (`whsec_…`). Local dev: from `stripe listen`. Required when the webhook route receives events.",
		schema: (value) => value || undefined,
	},
	STRIPE_PRICE_PRO: {
		description: "Stripe Price ID for the Pro plan (`price_…`). Leave unset to omit that plan.",
		schema: (value) => value || undefined,
	},
})
