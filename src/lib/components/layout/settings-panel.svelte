<script lang="ts">
	import type { Snippet } from "svelte"

	import Text from "#lib/components/text.svelte"
	import * as Card from "#lib/components/ui/card/index.js"

	let {
		title,
		description,
		children,
	}: {
		title: string
		description?: string
		children: Snippet
	} = $props()
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>
			<Text class="font-semibold">{title}</Text>
		</Card.Title>
		{#if description}
			<Text variant="small">{description}</Text>
		{/if}
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		{@render children()}
	</Card.Content>
</Card.Root>
