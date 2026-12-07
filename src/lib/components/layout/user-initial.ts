export function userInitial(name: string, email: string): string {
	const letter = name.trim()[0] ?? email.trim()[0]
	return letter ? letter.toUpperCase() : "?"
}
