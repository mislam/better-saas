<script lang="ts">
	import { untrack } from "svelte"

	import { authEmailIssue } from "#lib/auth/email.ts"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"
	import { enhance } from "$app/forms"
	import { resolve } from "$app/paths"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	let email = $state(untrack(() => data.initialEmail))

	const emailReady = $derived(authEmailIssue(email) === null)
</script>

{#if form?.ok}
	<AuthShell title="Check your inbox">
		<Text class="text-muted-foreground">Open the reset link sent to your email.</Text>
		<Button href={resolve("/(auth)/login")} class="w-full" size="lg">Back to log in</Button>
	</AuthShell>
{:else}
	<AuthShell title="Forgot password" description="We'll email you a link to reset your password.">
		<form method="post" novalidate class="flex flex-col gap-4" use:enhance>
			<div class="flex flex-col gap-2">
				<Label for="email">Email</Label>
				<Input
					id="email"
					name="email"
					type="email"
					autocomplete="email"
					placeholder="Email"
					required
					size="lg"
					bind:value={email}
				/>
			</div>
			{#if form?.message}
				<Text variant="small" class="text-destructive">{form.message}</Text>
			{/if}
			<Button type="submit" class="w-full" size="lg" disabled={!emailReady}>Send reset link</Button>
		</form>
		<Text variant="small" class="text-center">
			<a
				href={resolve("/(auth)/login")}
				class="font-medium text-foreground underline underline-offset-4"
			>
				Back to log in
			</a>
		</Text>
	</AuthShell>
{/if}
