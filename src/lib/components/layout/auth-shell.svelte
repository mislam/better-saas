<script lang="ts">
	import type { Snippet } from "svelte"

	import Text from "#lib/components/text.svelte"

	let {
		title,
		description,
		brand,
		children,
	}: {
		title: string
		description: string
		brand?: Snippet
		children: Snippet
	} = $props()
</script>

<div class="min-h-dvh bg-background lg:grid lg:grid-cols-2">
	<div class="flex items-center px-4 py-12 sm:px-6 lg:px-8">
		<div class="mx-auto flex w-full max-w-(--width-auth) flex-col gap-6">
			<div class="flex flex-col gap-2">
				<Text variant="heading">{title}</Text>
				<Text variant="lead">{description}</Text>
			</div>
			{@render children()}
		</div>
	</div>
	<div class="hidden items-center justify-center bg-surface-brand p-12 lg:flex">
		{#if brand}
			<div class="max-w-(--width-reading)">
				{@render brand()}
			</div>
		{/if}
	</div>
</div>
