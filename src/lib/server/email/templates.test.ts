import { describe, expect, it } from "vitest"

import { googleSignInEmail, resetPasswordEmail, verificationEmail } from "./templates.ts"

const url = `https://app.example/verify?token=a&b=1`

describe("email templates", () => {
	it("puts the verification link in text and escaped html", () => {
		const message = verificationEmail(url)
		expect(message.subject).toBe("Verify your email")
		expect(message.text).toContain(url)
		expect(message.html).toContain("https://app.example/verify?token=a&amp;b=1")
		expect(message.html).not.toContain("token=a&b=1")
	})

	it("points a Google-only account at log in", () => {
		const message = googleSignInEmail("https://app.example/login")
		expect(message.subject).toBe("Sign in with Google")
		expect(message.text).toContain("Continue with Google")
		expect(message.html).toContain('href="https://app.example/login"')
	})

	it("puts the reset link in text and html", () => {
		const message = resetPasswordEmail("https://app.example/reset")
		expect(message.subject).toBe("Reset your password")
		expect(message.text).toContain("https://app.example/reset")
		expect(message.html).toContain('href="https://app.example/reset"')
	})
})
