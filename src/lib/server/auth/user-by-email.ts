import { eq } from "drizzle-orm"

import { normalizeAuthEmail } from "#lib/server/auth/normalize-email.ts"
import type { SignInMethod } from "#lib/server/auth/signup-existing-email.ts"
import { db } from "#lib/server/db/index.ts"
import { account, user } from "#lib/server/db/schema.ts"

export type AuthUserByEmail = {
	id: string
	emailVerified: boolean
}

export async function findUserByAuthEmail(email: string): Promise<AuthUserByEmail | null> {
	const normalized = normalizeAuthEmail(email)
	const rows = await db
		.select({ id: user.id, emailVerified: user.emailVerified })
		.from(user)
		.where(eq(user.email, normalized))
		.limit(1)
	return rows[0] ?? null
}

export async function findSignInMethods(userId: string): Promise<SignInMethod[]> {
	const rows = await db
		.select({ providerId: account.providerId, password: account.password })
		.from(account)
		.where(eq(account.userId, userId))
	return rows.map((row) => ({
		providerId: row.providerId,
		hasPassword: Boolean(row.password),
	}))
}
