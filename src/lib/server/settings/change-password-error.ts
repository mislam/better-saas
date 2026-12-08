import { APIError } from "better-auth/api"

export const invalidCurrentPasswordMessage = "The current password is incorrect."

export function changePasswordErrorMessage(error: unknown, fallback: string): string {
	if (!(error instanceof APIError)) return fallback
	const code =
		error.body && typeof error.body === "object" && "code" in error.body
			? String(error.body.code)
			: null
	if (code === "INVALID_PASSWORD") return invalidCurrentPasswordMessage
	return error.message || fallback
}
