/** Whether a verification email should be sent for this address on resend. */
export function shouldSendSignupVerificationResend(
	user: {
		emailVerified: boolean
	} | null,
): boolean {
	return user !== null && !user.emailVerified
}
