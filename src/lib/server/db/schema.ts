import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core"

import { user } from "./auth.schema"

export const rateLimit = pgTable("rate_limit", {
	key: text("key").primaryKey(),
	count: integer("count").notNull(),
	// Absolute instant. Without a time zone, a non-UTC machine reads this as local time,
	// so a full window never expires, and saving that misread start pushes the lock later.
	windowStartedAt: timestamp("window_started_at", { withTimezone: true }).notNull(),
	windowMs: integer("window_ms").notNull(),
})

export const userBilling = pgTable("user_billing", {
	userId: text("user_id")
		.primaryKey()
		.references(() => user.id, { onDelete: "cascade" }),
	stripeCustomerId: text("stripe_customer_id"),
	subscriptionStatus: text("subscription_status"),
	stripePriceId: text("stripe_price_id"),
	currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
	cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false).notNull(),
	endedAt: timestamp("ended_at", { withTimezone: true }),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull()
		.$onUpdate(() => new Date()),
})

export * from "./auth.schema"
