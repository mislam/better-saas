const displayNameMaxLength = 200

export function parseDisplayName(raw: string): { name: string } | { error: string } {
	const name = raw.trim()
	if (name.length === 0) return { error: "Required." }
	if (name.length > displayNameMaxLength) return { error: "Use 200 characters or fewer." }
	return { name }
}
