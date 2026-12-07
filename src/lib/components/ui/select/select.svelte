<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down"
	import type { Snippet } from "svelte"
	import type { HTMLSelectAttributes } from "svelte/elements"

	import { cn, type WithElementRef } from "#lib/components/ui/utils.js"

	type SelectSize = "default" | "lg"

	type Props = WithElementRef<
		Omit<HTMLSelectAttributes, "size" | "children">,
		HTMLSelectElement
	> & {
		size?: SelectSize
		children?: Snippet
	}

	let {
		ref = $bindable(null),
		value = $bindable(),
		size = "default",
		class: className,
		children,
		"data-slot": dataSlot = "select",
		...restProps
	}: Props = $props()

	const height = $derived(size === "lg" ? "h-11 pr-9" : "h-9 pr-8")
	const icon = $derived(size === "lg" ? "size-5" : "size-4")
</script>

<div class="relative">
	<select
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			"w-full min-w-0 appearance-none rounded-lg border border-input bg-transparent py-1 pl-2.5 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
			height,
			className,
		)}
		bind:value
		{...restProps}
	>
		{@render children?.()}
	</select>
	<ChevronDownIcon
		class={cn(
			"pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground",
			icon,
		)}
		aria-hidden="true"
	/>
</div>
