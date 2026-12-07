<script lang="ts">
	import { isPasswordRuleFormMessage, unmetPasswordRules } from "#lib/auth/password.ts"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import PasswordField from "#lib/components/layout/password-field.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { enhance } from "$app/forms"
	import { resolve } from "$app/paths"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	const formError = $derived(
		form?.message && !isPasswordRuleFormMessage(form.message) ? form.message : null,
	)

	let password = $state("")

	const passwordReady = $derived(password.length > 0 && unmetPasswordRules(password).length === 0)
</script>

{#if data.error || !data.token}
	<AuthShell title="Link expired">
		<Text variant="body">This link is invalid or expired.</Text>
		<Button href={resolve("/(auth)/forgot-password")} class="w-full" size="lg">
			Request a new link
		</Button>
	</AuthShell>
{:else if form?.ok}
	<AuthShell title="Password updated" description="Sign in with your new password.">
		<Button href={resolve("/(auth)/login")} class="w-full" size="lg">Log in</Button>
	</AuthShell>
{:else}
	<AuthShell title="Choose a new password">
		<form method="post" class="flex flex-col gap-4" use:enhance>
			<input type="hidden" name="token" value={data.token} />
			<PasswordField
				id="password"
				label="New password"
				autocomplete="new-password"
				rules
				autofocus
				bind:value={password}
			/>
			{#if formError}
				<Text variant="small" class="text-destructive">{formError}</Text>
			{/if}
			<Button type="submit" class="w-full" size="lg" disabled={!passwordReady}>
				Update password
			</Button>
		</form>
	</AuthShell>
{/if}
