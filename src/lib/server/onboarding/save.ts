import { eq } from "drizzle-orm"

import { accountNameFromAnswers, type OnboardingAnswers } from "#lib/onboarding/fields.ts"
import { auth } from "#lib/server/auth/index.ts"
import { db } from "#lib/server/db/index.ts"
import { user } from "#lib/server/db/schema.ts"

export async function saveOnboarding(request: Request, userId: string, answers: OnboardingAnswers) {
	await db.update(user).set({ profile: answers }).where(eq(user.id, userId))
	const name = accountNameFromAnswers(answers)
	if (!name) return
	await auth.api.updateUser({
		body: { name },
		headers: request.headers,
	})
}
