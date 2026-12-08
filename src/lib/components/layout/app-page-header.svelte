<script lang="ts">
	import MenuIcon from "@lucide/svelte/icons/menu"
	import type { Snippet } from "svelte"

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
	<h1 class="min-w-0 flex-1 truncate text-xl font-semibold tracking-tight">{title}</h1>
	{#if actions}
		<div class="flex shrink-0 items-center gap-2">{@render actions()}</div>
	{/if}
</header>
