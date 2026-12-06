import { APIError } from "better-auth/api"

export const invalidCredentialsMessage = "The provided credentials are invalid."

export function signInErrorMessage(error: APIError, fallback: string): string {
	const code =
		error.body && typeof error.body === "object" && "code" in error.body
			? String(error.body.code)
			: null

	if (code === "INVALID_EMAIL_OR_PASSWORD" || error.message === "Invalid email or password") {
		return invalidCredentialsMessage
	}

	return error.message || fallback
}
