<script lang="ts">
	import type { Snippet } from "svelte"

	import { isCredentialPasswordSubmit } from "#lib/auth/credential-form-action.ts"
	import { authEmailIssue, isValidAuthEmail } from "#lib/auth/email.ts"
	import { isPasswordRuleFormMessage, unmetPasswordRules } from "#lib/auth/password.ts"
	import AuthEmailField from "#lib/components/layout/auth-email-field.svelte"
	import PasswordField from "#lib/components/layout/password-field.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { enhance } from "$app/forms"
	import { resolve } from "$app/paths"

	export type AuthCredentialMode = "login" | "signup"

	export type AuthCredentialFormResult = {
		ok?: boolean
		message?: string
		email?: string
		continued?: boolean
	}

	let {
		mode,
		form,
		initialEmail = "",
		oauth,
		footer,
	}: {
		mode: AuthCredentialMode
		form: AuthCredentialFormResult | null | undefined
		initialEmail?: string
		/** Reserved for social sign-in buttons and an OR divider. */
		oauth?: Snippet
		footer?: Snippet
	} = $props()

	let email = $state("")
	let password = $state("")
	let step = $state<"email" | "password">("email")
	let didPrefill = $state(false)

	$effect.pre(() => {
		if (!didPrefill && initialEmail) {
			email = initialEmail
			didPrefill = true
		}
	})

	const formError = $derived(
		form?.message && !(mode === "signup" && isPasswordRuleFormMessage(form.message))
			? form.message
			: null,
	)

	let emailClientError = $state<string | null>(null)

	const emailStepError = $derived(step === "email" ? (form?.message ?? emailClientError) : null)

	const emailReady = $derived(authEmailIssue(email) === null)

	const passwordReady = $derived(
		password.length > 0 && (mode === "login" || unmetPasswordRules(password).length === 0),
	)

	function continueWithEmail(event: SubmitEvent) {
		if (step !== "email") return
		event.preventDefault()
		const issue = authEmailIssue(email)
		if (issue) {
			emailClientError = issue
			return
		}
		emailClientError = null
		step = "password"
	}

	function editEmail() {
		step = "email"
		emailClientError = null
		password = ""
	}

	const forgotPasswordHref = $derived(
		isValidAuthEmail(email)
			? resolve(`/(auth)/forgot-password?email=${encodeURIComponent(email.trim())}`)
			: resolve("/(auth)/forgot-password"),
	)

	const formAction = $derived.by(() => {
		if (mode === "login" && step === "password") return "?/signIn"
		if (mode === "signup" && step === "password") return "?/signUp"
		return undefined
	})
</script>

<form
	method="post"
	novalidate
	class="flex flex-col gap-4"
	action={formAction}
	use:enhance={({ action, cancel }) => {
		if (!isCredentialPasswordSubmit(action)) {
			cancel()
			return
		}
		return async ({ result, update }) => {
			await update()
			if (result.type === "failure" && result.data?.email) {
				email = String(result.data.email)
				if (result.data.continued) step = "password"
			}
		}
	}}
	onsubmit={step === "email" ? continueWithEmail : undefined}
>
	{#if oauth}
		{@render oauth()}
	{/if}
	<AuthEmailField
		bind:email
		confirmed={step === "password"}
		submitName={false}
		onEdit={editEmail}
	/>
	{#if emailStepError}
		<Text variant="small" class="text-destructive">{emailStepError}</Text>
	{/if}
	{#if step === "password"}
		<input type="hidden" name="email" value={email} />
		{#if mode === "login"}
			<PasswordField
				id="password"
				label="Password"
				autocomplete="current-password"
				autofocus
				bind:value={password}
			>
				{#snippet labelExtra()}
					<a
						href={forgotPasswordHref}
						class="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
					>
						Forgot password?
					</a>
				{/snippet}
			</PasswordField>
		{:else}
			<PasswordField
				id="password"
				label="Password"
				autocomplete="new-password"
				rules
				autofocus
				bind:value={password}
			/>
		{/if}
		{#if formError}
			<Text variant="small" class="text-destructive">{formError}</Text>
		{/if}
		<Button type="submit" class="w-full" size="lg" disabled={!passwordReady}>
			{mode === "signup" ? "Create your account" : "Log in"}
		</Button>
	{:else}
		<Button type="submit" class="w-full" size="lg" disabled={!emailReady}>Continue</Button>
	{/if}
</form>
{#if footer}
	{@render footer()}
{/if}
