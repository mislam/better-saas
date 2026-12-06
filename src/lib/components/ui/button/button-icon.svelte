<script lang="ts">
	import type { Snippet } from "svelte"

	export type ButtonIconPosition = "start" | "end"

	let {
		position,
		children,
	}: {
		position: ButtonIconPosition
		children: Snippet
	} = $props()

	const dataIcon = $derived(position === "start" ? "inline-start" : "inline-end")
</script>

<span data-icon={dataIcon} class="inline-flex shrink-0">
	{@render children()}
</span>
