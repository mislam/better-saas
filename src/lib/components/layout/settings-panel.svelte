<script lang="ts">
	import type { Snippet } from "svelte"

	import * as Card from "#lib/components/ui/card/index.js"

	let {
		title,
		description,
		titleClass,
		children,
	}: {
		title: string
		description?: string
		titleClass?: string
		children: Snippet
	} = $props()
</script>

<Card.Root>
	<Card.Header>
		<Card.Title class={titleClass}>{title}</Card.Title>
		{#if description}
			<Card.Description>{description}</Card.Description>
		{/if}
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		{@render children()}
	</Card.Content>
</Card.Root>
