export function isPlatformAdmin(user: { role?: string | null }): boolean {
	return user.role === "admin"
}
