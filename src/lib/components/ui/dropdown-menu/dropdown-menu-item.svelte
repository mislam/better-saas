<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"

	import { cn } from "#lib/components/ui/utils.js"

	import { dropdownMenuRow } from "./dropdown-menu-row.ts"

	let {
		ref = $bindable(null),
		class: className,
		inset,
		variant = "default",
		...restProps
	}: DropdownMenuPrimitive.ItemProps & {
		inset?: boolean
		variant?: "default" | "destructive"
	} = $props()
</script>

<DropdownMenuPrimitive.Item
	bind:ref
	data-slot="dropdown-menu-item"
	data-inset={inset}
	data-variant={variant}
	class={cn(
		dropdownMenuRow,
		"group/dropdown-menu-item data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/10 data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:hover:bg-destructive/20 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:*:[svg]:text-destructive",
		className,
	)}
	{...restProps}
/>
