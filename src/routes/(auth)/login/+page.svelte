<script lang="ts">
	import AuthCredentialForm from "#lib/components/layout/auth-credential-form.svelte"
	import AuthOAuthButtons from "#lib/components/layout/auth-oauth-buttons.svelte"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { resolve } from "$app/paths"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()
</script>

<AuthShell title="Log in">
	<AuthCredentialForm mode="login" {form}>
		{#snippet oauth()}
			{#if data.signIn.google}
				<AuthOAuthButtons google />
			{/if}
		{/snippet}
		{#snippet footer()}
			<Text variant="small" class="text-center">
				Don't have an account?
				<a
					href={resolve("/(auth)/signup")}
					class="font-medium text-foreground underline underline-offset-4"
				>
					Sign up
				</a>
			</Text>
		{/snippet}
	</AuthCredentialForm>
</AuthShell>
