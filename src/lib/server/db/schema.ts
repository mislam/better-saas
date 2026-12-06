import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core"

export const rateLimit = pgTable("rate_limit", {
	key: text("key").primaryKey(),
	count: integer("count").notNull(),
	windowStartedAt: timestamp("window_started_at").notNull(),
	windowMs: integer("window_ms").notNull(),
})

export * from "./auth.schema"
