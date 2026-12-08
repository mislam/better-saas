<script lang="ts">
	import "./layout.css"

	import favicon from "#lib/assets/favicon.svg"
	import { startAppearanceSync } from "#lib/components/theme/state.svelte.ts"
	import { ToastRegion } from "#lib/components/toast/index.ts"

	import type { LayoutProps } from "./$types"

	let { children }: LayoutProps = $props()

	startAppearanceSync()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
<ToastRegion />
