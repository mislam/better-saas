import { eq } from "drizzle-orm"

import { findSignInMethods } from "#lib/server/auth/user-by-email.ts"
import { db } from "#lib/server/db/index.ts"
import { account } from "#lib/server/db/schema.ts"

export type SettingsAccountMethods = {
	hasPassword: boolean
	googleLinked: boolean
	googleAccountId: string | null
}

export async function settingsAccountMethods(userId: string): Promise<SettingsAccountMethods> {
	const methods = await findSignInMethods(userId)
	const hasPassword = methods.some(
		(method) => method.providerId === "credential" && method.hasPassword,
	)
	const rows = await db
		.select({ id: account.id, providerId: account.providerId })
		.from(account)
		.where(eq(account.userId, userId))
	const google = rows.find((row) => row.providerId === "google")
	return {
		hasPassword,
		googleLinked: google !== undefined,
		googleAccountId: google?.id ?? null,
	}
}
