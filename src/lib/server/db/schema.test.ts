import { getTableConfig } from "drizzle-orm/pg-core"
import { describe, expect, it } from "vitest"

import { rateLimit } from "./schema.ts"

describe("rateLimit", () => {
	it("stores the window start as an absolute instant", () => {
		const column = getTableConfig(rateLimit).columns.find(
			(entry) => entry.name === "window_started_at",
		)
		expect(column?.getSQLType()).toBe("timestamp with time zone")
	})
})
