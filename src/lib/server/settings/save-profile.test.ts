import { beforeEach, describe, expect, it, vi } from "vitest"

const { updateUser, where, set, update } = vi.hoisted(() => {
	const where = vi.fn().mockResolvedValue(undefined)
	const set = vi.fn().mockReturnValue({ where })
	const update = vi.fn().mockReturnValue({ set })
	const updateUser = vi.fn()
	return { updateUser, where, set, update }
})

vi.mock("#lib/server/auth/index.ts", () => ({
	auth: { api: { updateUser } },
}))

vi.mock("#lib/server/db/index.ts", () => ({
	db: { update },
}))

import { saveProfileName } from "./save-profile.ts"

describe("saveProfileName", () => {
	beforeEach(() => {
		updateUser.mockReset()
		update.mockClear()
		set.mockClear()
		where.mockClear()
	})

	it("updates Better Auth name only when profile has no name answer", async () => {
		await saveProfileName(
			new Request("https://app.test"),
			"user-1",
			{ source: "Other" },
			"Ada Lovelace",
		)

		expect(updateUser).toHaveBeenCalledWith({
			body: { name: "Ada Lovelace" },
			headers: expect.any(Headers),
		})
		expect(update).not.toHaveBeenCalled()
	})

	it("keeps user.profile.name aligned when that answer exists", async () => {
		await saveProfileName(
			new Request("https://app.test"),
			"user-1",
			{ name: "Old", source: "Search engine" },
			"Ada Lovelace",
		)

		expect(set).toHaveBeenCalledWith({
			profile: { name: "Ada Lovelace", source: "Search engine" },
		})
		expect(where).toHaveBeenCalled()
	})
})
