<script lang="ts">
	import { appName } from "#lib/app.ts"
	import PageNotFound from "#lib/components/layout/page-not-found.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { resolve } from "$app/paths"
	import { page } from "$app/state"

	let { error }: { error: Error & { message?: string } } = $props()

	const isNotFound = $derived(page.status === 404)
	const title = $derived(isNotFound ? "Page not found" : "Something went wrong")
</script>

<svelte:head>
	<title>{title} · {appName}</title>
</svelte:head>

{#if isNotFound}
	<PageNotFound />
{:else}
	<div
		class="flex min-h-dvh flex-col items-center justify-center gap-8 bg-background px-4 py-16 text-center"
	>
		<div class="flex max-w-md flex-col items-center gap-2">
			<Text variant="heading">{title}</Text>
			<Text class="text-balance text-muted-foreground">
				{error.message ?? "An unexpected error occurred. Try again or return home."}
			</Text>
		</div>
		<Button href={resolve("/(marketing)")} pill size="lg">Go home</Button>
	</div>
{/if}
