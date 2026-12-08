import { eq } from "drizzle-orm"

import { auth } from "#lib/server/auth/index.ts"
import { db } from "#lib/server/db/index.ts"
import { user } from "#lib/server/db/schema.ts"

export async function saveProfileName(
	request: Request,
	userId: string,
	profile: Record<string, string>,
	name: string,
) {
	await auth.api.updateUser({
		body: { name },
		headers: request.headers,
	})
	if (!("name" in profile)) return
	await db
		.update(user)
		.set({ profile: { ...profile, name } })
		.where(eq(user.id, userId))
}
