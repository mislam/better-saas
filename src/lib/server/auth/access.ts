import { error, redirect, type RequestEvent } from "@sveltejs/kit"

export function isPlatformAdmin(user: { role?: string | null }): boolean {
	return user.role === "admin"
}

export function homePath(user: { role?: string | null }): "/admin" | "/dashboard" {
	return isPlatformAdmin(user) ? "/admin" : "/dashboard"
}

export function requireUser(event: RequestEvent) {
	const user = event.locals.user
	if (!user) redirect(302, "/login")
	return user
}

export function requireAdmin(event: RequestEvent) {
	const user = event.locals.user
	if (!user || !isPlatformAdmin(user)) error(404, "Not found")
	return user
}
