/** True when the post is the password step. An actionless post 404s. */
export function isCredentialPasswordSubmit(action: URL): boolean {
	return action.searchParams.has("/signIn") || action.searchParams.has("/signUp")
}
