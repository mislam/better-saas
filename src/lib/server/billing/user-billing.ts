import { eq } from "drizzle-orm"

import { db } from "#lib/server/db/index.ts"
import { userBilling } from "#lib/server/db/schema.ts"

import { planNameForPriceId } from "./plans.ts"

export type UserBillingRow = {
	stripeCustomerId: string | null
	subscriptionStatus: string | null
	stripePriceId: string | null
	currentPeriodEnd: Date | null
	cancelAtPeriodEnd: boolean
	endedAt: Date | null
}

export type UserBillingStatus = UserBillingRow & {
	planName: string | null
}

export type SubscriptionState = {
	stripeCustomerId: string
	subscriptionStatus: string | null
	stripePriceId: string | null
	currentPeriodEnd: Date | null
	cancelAtPeriodEnd: boolean
	endedAt: Date | null
}

export function emptyStoredSubscriptionFields(): Pick<
	SubscriptionState,
	"subscriptionStatus" | "stripePriceId" | "currentPeriodEnd" | "cancelAtPeriodEnd" | "endedAt"
> {
	return {
		subscriptionStatus: null,
		stripePriceId: null,
		currentPeriodEnd: null,
		cancelAtPeriodEnd: false,
		endedAt: null,
	}
}

export async function readUserBilling(userId: string): Promise<UserBillingRow | null> {
	const [row] = await db
		.select({
			stripeCustomerId: userBilling.stripeCustomerId,
			subscriptionStatus: userBilling.subscriptionStatus,
			stripePriceId: userBilling.stripePriceId,
			currentPeriodEnd: userBilling.currentPeriodEnd,
			cancelAtPeriodEnd: userBilling.cancelAtPeriodEnd,
			endedAt: userBilling.endedAt,
		})
		.from(userBilling)
		.where(eq(userBilling.userId, userId))
		.limit(1)
	return row ?? null
}

export async function readBillingStatus(userId: string): Promise<UserBillingStatus | null> {
	const row = await readUserBilling(userId)
	if (!row) return null
	return {
		...row,
		planName: planNameForPriceId(row.stripePriceId),
	}
}

export async function findUserIdByStripeCustomer(customerId: string): Promise<string | null> {
	const [row] = await db
		.select({ userId: userBilling.userId })
		.from(userBilling)
		.where(eq(userBilling.stripeCustomerId, customerId))
		.limit(1)
	return row?.userId ?? null
}

export async function upsertStripeCustomer(
	userId: string,
	stripeCustomerId: string,
): Promise<void> {
	await db.insert(userBilling).values({ userId, stripeCustomerId }).onConflictDoUpdate({
		target: userBilling.userId,
		set: { stripeCustomerId },
	})
}

export async function upsertSubscriptionState(
	userId: string,
	state: SubscriptionState,
): Promise<void> {
	await db
		.insert(userBilling)
		.values({ userId, ...state })
		.onConflictDoUpdate({
			target: userBilling.userId,
			set: state,
		})
}
