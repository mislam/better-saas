import { appName } from "#lib/app.ts"

/** Address only. A display name in the env value is ignored. */
export function mailboxAddress(from: string): string {
	const trimmed = from.trim()
	const wrapped = trimmed.match(/<([^>]+)>/)
	return (wrapped?.[1] ?? trimmed).trim()
}

export function fromHeader(from: string): string {
	return `${appName} <${mailboxAddress(from)}>`
}
