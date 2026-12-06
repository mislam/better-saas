<script lang="ts">
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { resolve } from "$app/paths"

	import type { PageData } from "./$types"

	let { data }: { data: PageData } = $props()
</script>

<AuthShell title={data.error ? "Link expired" : "Email verified"}>
	<Text variant="body">
		{#if data.error}
			This link is invalid or expired. Sign in and we can send another.
		{:else}
			Your email is verified. Sign in to continue.
		{/if}
	</Text>
	<Button href={resolve("/(auth)/login")} class="w-full" size="lg">Log in</Button>
</AuthShell>
