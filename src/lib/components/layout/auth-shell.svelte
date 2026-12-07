<script lang="ts">
	import type { Snippet } from "svelte"

	import { appName } from "#lib/app.ts"
	import Text from "#lib/components/text.svelte"
	import { resolve } from "$app/paths"

	let {
		title,
		description,
		brand,
		children,
	}: {
		title: string
		description?: string
		brand?: Snippet
		children: Snippet
	} = $props()
</script>

<div class="min-h-dvh bg-background lg:grid lg:grid-cols-2">
	<div class="flex w-full items-center justify-center px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
		<div class="flex w-full max-w-(--width-auth) flex-col gap-6 lg:max-w-(--width-auth-form)">
			<div class="flex flex-col gap-2">
				<a href={resolve("/(marketing)")} class="text-sm font-semibold tracking-tight">
					{appName}
				</a>
				<Text variant="heading">{title}</Text>
				{#if description}
					<Text class="text-muted-foreground">{description}</Text>
				{/if}
			</div>
			{@render children()}
		</div>
	</div>
	<div class="hidden items-center justify-center bg-surface-brand p-12 lg:flex">
		<div class="max-w-(--width-reading)">
			{#if brand}
				{@render brand()}
			{:else}
				<Text variant="heading">Your work, in one place</Text>
				<Text class="mt-3 text-muted-foreground">
					One account for the product. This panel follows light and dark.
				</Text>
			{/if}
		</div>
	</div>
</div>
