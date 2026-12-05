<script lang="ts">
	import "./layout.css"

	import favicon from "#lib/assets/favicon.svg"
	import { startAppearanceSync } from "#lib/components/theme/state.svelte.ts"
	import { page } from "$app/state"

	import type { LayoutProps } from "./$types"
	import DemoLinks from "./demo/DemoLinks.svelte"

	let { children }: LayoutProps = $props()

	const showDemoLinks = $derived(!page.url.pathname.startsWith("/demo/ui"))

	startAppearanceSync()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
{#if showDemoLinks}
	<DemoLinks />
{/if}
