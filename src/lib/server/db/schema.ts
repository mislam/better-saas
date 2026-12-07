import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core"

export const rateLimit = pgTable("rate_limit", {
	key: text("key").primaryKey(),
	count: integer("count").notNull(),
	// Absolute instant. Without a time zone, a non-UTC machine reads this as local time,
	// so a full window never expires, and saving that misread start pushes the lock later.
	windowStartedAt: timestamp("window_started_at", { withTimezone: true }).notNull(),
	windowMs: integer("window_ms").notNull(),
})

export * from "./auth.schema"
