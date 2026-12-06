<script lang="ts">
	import type { Snippet } from "svelte"
	import type { HTMLAttributes } from "svelte/elements"

	import { cn } from "#lib/components/ui/utils.js"

	let {
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLDivElement> & { children: Snippet } = $props()
</script>

<div class={cn("mx-auto w-full max-w-(--width-content) px-4 sm:px-6 lg:px-8", className)} {...rest}>
	{@render children()}
</div>
