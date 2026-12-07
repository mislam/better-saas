export type EmailMessage = {
	subject: string
	text: string
	html: string
}

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
}

function linkMessage(subject: string, intro: string, url: string): EmailMessage {
	return {
		subject,
		text: `${intro}\n\n${url}\n`,
		html: `<p>${escapeHtml(intro)}</p><p><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></p>`,
	}
}

export function verificationEmail(url: string): EmailMessage {
	return linkMessage(
		"Verify your email",
		"Confirm this address to finish creating your account.",
		url,
	)
}

export function googleSignInEmail(loginUrl: string): EmailMessage {
	return linkMessage(
		"Sign in with Google",
		"This address already has an account. Continue with Google to sign in. If you did not try to create a password, you can ignore this email.",
		loginUrl,
	)
}

export function resetPasswordEmail(url: string): EmailMessage {
	return linkMessage(
		"Reset your password",
		"Use this link to choose a new password. If you did not ask for a reset, you can ignore this email.",
		url,
	)
}
