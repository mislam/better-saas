<script lang="ts">
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right"
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"

	import { cn } from "#lib/components/ui/utils.js"

	import { dropdownMenuRow } from "./dropdown-menu-row.ts"

	let {
		ref = $bindable(null),
		class: className,
		inset,
		children,
		...restProps
	}: DropdownMenuPrimitive.SubTriggerProps & {
		inset?: boolean
	} = $props()
</script>

<DropdownMenuPrimitive.SubTrigger
	bind:ref
	data-slot="dropdown-menu-sub-trigger"
	data-inset={inset}
	class={cn(dropdownMenuRow, "data-inset:pl-7 data-open:bg-popover-accent", className)}
	{...restProps}
>
	{@render children?.()}
	<ChevronRightIcon class="cn-rtl-flip ml-auto" />
</DropdownMenuPrimitive.SubTrigger>
