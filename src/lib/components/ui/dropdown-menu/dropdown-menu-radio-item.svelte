<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check"
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"

	import { cn, type WithoutChild } from "#lib/components/ui/utils.js"

	import { dropdownMenuRow } from "./dropdown-menu-row.ts"

	let {
		ref = $bindable(null),
		class: className,
		children: childrenProp,
		closeOnSelect = false,
		...restProps
	}: WithoutChild<DropdownMenuPrimitive.RadioItemProps> = $props()
</script>

<DropdownMenuPrimitive.RadioItem
	bind:ref
	{closeOnSelect}
	data-slot="dropdown-menu-radio-item"
	class={cn(dropdownMenuRow, "pr-8 data-inset:pl-7", className)}
	{...restProps}
>
	{#snippet children({ checked })}
		<span
			class="pointer-events-none absolute right-2 flex items-center justify-center"
			data-slot="dropdown-menu-radio-item-indicator"
		>
			{#if checked}
				<CheckIcon />
			{/if}
		</span>
		{@render childrenProp?.({ checked })}
	{/snippet}
</DropdownMenuPrimitive.RadioItem>
