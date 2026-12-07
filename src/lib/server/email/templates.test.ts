import { describe, expect, it } from "vitest"

import { appName } from "#lib/app.ts"

import { googleSignInEmail, resetPasswordEmail, verificationEmail } from "./templates.ts"

const url = `https://app.example/verify?token=a&b=1`

function letterText(action: string, note: string, link: string): string {
	return [action, "", link, "", note, "", "Thanks,", "", `The ${appName} team`, ""].join("\n")
}

describe("email templates", () => {
	it("puts the verification link in text and escaped html", () => {
		const message = verificationEmail(url)
		expect(message.subject).toBe(`Verify your email for ${appName}`)
		expect(message.text).toBe(
			letterText(
				`Follow this link to verify your email address for ${appName}.`,
				"If you did not ask to verify this address, you can ignore this email.",
				url,
			),
		)
		expect(message.html).toContain("https://app.example/verify?token=a&amp;b=1")
		expect(message.html).not.toContain("token=a&b=1")
		expect(message.html).not.toContain("<p>Hi,</p>")
		expect(message.html).toContain(`<p>The ${appName} team</p>`)
	})

	it("points a Google-only account at log in", () => {
		const loginUrl = "https://app.example/login"
		const message = googleSignInEmail(loginUrl)
		expect(message.subject).toBe(`Sign in with Google for ${appName}`)
		expect(message.text).toBe(
			letterText(
				`This address already has a ${appName} account. Continue with Google to sign in.`,
				"If you did not try to create a password, you can ignore this email.",
				loginUrl,
			),
		)
		expect(message.html).toContain('href="https://app.example/login"')
	})

	it("puts the reset link in text and html", () => {
		const resetUrl = "https://app.example/reset"
		const message = resetPasswordEmail(resetUrl)
		expect(message.subject).toBe(`Reset your password for ${appName}`)
		expect(message.text).toBe(
			letterText(
				`Follow this link to reset your ${appName} password.`,
				"If you did not ask to reset your password, you can ignore this email.",
				resetUrl,
			),
		)
		expect(message.html).toContain('href="https://app.example/reset"')
	})
})
