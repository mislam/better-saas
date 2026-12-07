import { appName } from "#lib/app.ts"

export type EmailMessage = {
	subject: string
	text: string
	html: string
}

const signOff = `The ${appName} team`

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
}

function letter(subject: string, action: string, note: string, url: string): EmailMessage {
	const text = [action, "", url, "", note, "", "Thanks,", "", signOff, ""].join("\n")
	const html = [
		`<p>${escapeHtml(action)}</p>`,
		`<p><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></p>`,
		`<p>${escapeHtml(note)}</p>`,
		"<p>Thanks,</p>",
		`<p>${escapeHtml(signOff)}</p>`,
	].join("")
	return { subject, text, html }
}

export function verificationEmail(url: string): EmailMessage {
	return letter(
		`Verify your email for ${appName}`,
		`Follow this link to verify your email address for ${appName}.`,
		"If you did not ask to verify this address, you can ignore this email.",
		url,
	)
}

export function googleSignInEmail(loginUrl: string): EmailMessage {
	return letter(
		`Sign in with Google for ${appName}`,
		`This address already has a ${appName} account. Continue with Google to sign in.`,
		"If you did not try to create a password, you can ignore this email.",
		loginUrl,
	)
}

export function resetPasswordEmail(url: string): EmailMessage {
	return letter(
		`Reset your password for ${appName}`,
		`Follow this link to reset your ${appName} password.`,
		"If you did not ask to reset your password, you can ignore this email.",
		url,
	)
}
