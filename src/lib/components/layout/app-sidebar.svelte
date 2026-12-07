<script lang="ts">
	import { appName } from "#lib/app.ts"
	import { resolve } from "$app/paths"
	import { page } from "$app/state"

	import { appNavItems, type AppUser } from "./app-nav.ts"
	import { appSidebarRowClasses } from "./app-sidebar-item.ts"
	import AppUserMenu from "./app-user-menu.svelte"

	let { user, onNavigate }: { user: AppUser; onNavigate?: () => void } = $props()
</script>

<div class="flex h-full flex-col gap-2">
	<div class="flex h-8 items-center px-2 text-base font-semibold text-sidebar-foreground">
		{appName}
	</div>
	<nav class="flex flex-col" aria-label="App">
		{#each appNavItems(user) as item (item.href)}
			{@const href = resolve(item.href)}
			{@const active = page.url.pathname === href}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href is resolve() above -->
			<a
				{href}
				class={appSidebarRowClasses({ active })}
				aria-current={active ? "page" : undefined}
				onclick={onNavigate}
			>
				<item.icon class="size-4 shrink-0" aria-hidden="true" />
				<span class="truncate">{item.label}</span>
			</a>
		{/each}
	</nav>
	<div class="mt-auto">
		<AppUserMenu {user} />
	</div>
</div>
