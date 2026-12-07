<script lang="ts">
	import MenuIcon from "@lucide/svelte/icons/menu"
	import type { Snippet } from "svelte"

	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"

	import { getOpenMobileNav } from "./app-mobile-nav.ts"

	let { title, actions }: { title: string; actions?: Snippet } = $props()

	const openMobileNav = getOpenMobileNav()
</script>

<header class="mb-6 flex items-center gap-2">
	<Button
		variant="outline"
		size="icon"
		class="lg:hidden"
		aria-label="Open navigation"
		onclick={openMobileNav}
	>
		<MenuIcon />
	</Button>
	<Text variant="heading" class="min-w-0 flex-1 truncate">{title}</Text>
	{#if actions}
		<div class="flex shrink-0 items-center gap-2">{@render actions()}</div>
	{/if}
</header>
