import { eq } from "drizzle-orm"

import { db } from "#lib/server/db/index.ts"
import { user } from "#lib/server/db/schema.ts"
import { normalizeAuthEmail } from "#lib/server/normalize-auth-email.ts"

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
