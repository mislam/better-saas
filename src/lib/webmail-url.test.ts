import { describe, expect, it } from "vitest"

import { webmailInbox } from "./webmail-url.ts"

describe("webmailInbox", () => {
	it("maps common domains", () => {
		expect(webmailInbox("ada@gmail.com")?.label).toBe("Gmail")
		expect(webmailInbox("ada@outlook.com")?.url).toBe("https://outlook.live.com")
	})

	it("returns null for unknown hosts", () => {
		expect(webmailInbox("ada@example.com")).toBeNull()
	})
})
