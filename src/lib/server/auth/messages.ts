export const verifyEmailBeforeSignInMessage =
	"Verify your email before signing in. We sent another link."

export const verifyEmailAlreadySentMessage =
	"Verify your email before signing in. Check the link we already sent."

/** `sent` is true only when this attempt handed off another verification email. */
export function unverifiedSignInMessage(sent: boolean): string {
	return sent ? verifyEmailBeforeSignInMessage : verifyEmailAlreadySentMessage
}

export const tooManyAttemptsMessage = "Too many attempts. Try again later."
