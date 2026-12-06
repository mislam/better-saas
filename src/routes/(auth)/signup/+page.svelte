<script lang="ts">
	import AuthCheckInbox from "#lib/components/layout/auth-check-inbox.svelte"
	import AuthCredentialForm from "#lib/components/layout/auth-credential-form.svelte"
	import AuthOAuthButtons from "#lib/components/layout/auth-oauth-buttons.svelte"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { resolve } from "$app/paths"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	let pendingEmail = $state("")

	$effect.pre(() => {
		if (form?.ok && form.email) pendingEmail = form.email
	})

	const resendError = $derived(
		form && "resendMessage" in form && form.resendMessage ? form.resendMessage : null,
	)
	const resent = $derived(Boolean(form?.ok && form.resent))
</script>

{#if pendingEmail}
	<AuthShell title="Check your inbox">
		<AuthCheckInbox email={pendingEmail} {resent} {resendError} />
	</AuthShell>
{:else}
	<AuthShell title="Create your account">
		<AuthCredentialForm mode="signup" {form} initialEmail={data.initialEmail}>
			{#snippet oauth()}
				{#if data.signIn.google}
					<AuthOAuthButtons google />
				{/if}
			{/snippet}
			{#snippet footer()}
				<Text variant="small" class="text-center">
					Already have an account?
					<a
						href={resolve("/(auth)/login")}
						class="font-medium text-foreground underline underline-offset-4"
					>
						Log in
					</a>
				</Text>
				<Text variant="footnote" class="text-center">
					By signing up, you agree to our
					<a
						href={resolve("/(marketing)/terms")}
						class="underline underline-offset-4 hover:text-foreground"
					>
						Terms of Service
					</a>
					and
					<a
						href={resolve("/(marketing)/privacy")}
						class="underline underline-offset-4 hover:text-foreground"
					>
						Privacy Policy.
					</a>
				</Text>
			{/snippet}
		</AuthCredentialForm>
	</AuthShell>
{/if}
