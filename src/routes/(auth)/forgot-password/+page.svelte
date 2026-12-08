<script lang="ts">
	import { untrack } from "svelte"

	import { authEmailIssue } from "#lib/auth/email.ts"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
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
		<p class="text-base leading-normal text-muted-foreground">
			Open the reset link sent to your email.
		</p>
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
				<p class="text-base leading-normal text-destructive">{form.message}</p>
			{/if}
			<Button type="submit" class="w-full" size="lg" disabled={!emailReady}>Send reset link</Button>
		</form>
		<p class="text-center text-sm text-muted-foreground">
			<a
				href={resolve("/(auth)/login")}
				class="font-medium text-foreground underline underline-offset-4"
			>
				Back to log in
			</a>
		</p>
	</AuthShell>
{/if}
