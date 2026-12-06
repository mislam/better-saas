export function nameFromEmail(email: string): string {
	const local = email.trim().split("@")[0] ?? ""
	return local || email.trim()
}
