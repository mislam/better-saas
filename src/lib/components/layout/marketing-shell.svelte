<script lang="ts">
	import type { Snippet } from "svelte"

	import { cn } from "#lib/components/ui/utils.js"

	type Variant = "default" | "muted" | "brand"

	let {
		variant = "default",
		header,
		footer,
		children,
	}: {
		variant?: Variant
		header?: Snippet
		footer?: Snippet
		children: Snippet
	} = $props()

	const surface: Record<Variant, string> = {
		default: "bg-background",
		muted: "bg-surface-muted",
		brand: "bg-surface-brand",
	}
</script>

<div class={cn("flex min-h-dvh flex-col text-foreground", surface[variant])}>
	{#if header}
		{@render header()}
	{/if}
	<main class="flex-1">
		{@render children()}
	</main>
	{#if footer}
		{@render footer()}
	{/if}
</div>
