<script lang="ts">
	import "./layout.css"

	import { ModeWatcher } from "mode-watcher"

	import favicon from "#lib/assets/favicon.svg"
	import { page } from "$app/state"

	import type { LayoutProps } from "./$types"
	import DemoLinks from "./demo/DemoLinks.svelte"

	let { children }: LayoutProps = $props()

	const showDemoLinks = $derived(!page.url.pathname.startsWith("/demo/ui"))
</script>

<ModeWatcher />

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
{#if showDemoLinks}
	<DemoLinks />
{/if}
