<script lang="ts">
	import type { Snippet } from "svelte"

	import * as Sheet from "#lib/components/ui/sheet/index.js"

	import { setOpenMobileNav } from "./app-mobile-nav.ts"
	import type { AppUser } from "./app-nav.ts"
	import AppSidebar from "./app-sidebar.svelte"

	let { user, children }: { user: AppUser; children: Snippet } = $props()

	let mobileNavOpen = $state(false)

	setOpenMobileNav(() => {
		mobileNavOpen = true
	})
</script>

<div class="flex min-h-dvh bg-sidebar p-2">
	<aside class="hidden w-62 shrink-0 pr-2 lg:block">
		<AppSidebar {user} />
	</aside>
	<main class="flex min-w-0 flex-1 flex-col rounded-xl border border-border bg-card">
		<div class="mx-auto flex w-full max-w-(--width-content) flex-1 flex-col p-4 sm:p-6">
			{@render children()}
		</div>
	</main>
</div>

<Sheet.Root bind:open={mobileNavOpen}>
	<Sheet.Content side="left" class="w-64 bg-sidebar p-2">
		<Sheet.Title class="sr-only">Navigation</Sheet.Title>
		<AppSidebar {user} onNavigate={() => (mobileNavOpen = false)} />
	</Sheet.Content>
</Sheet.Root>
