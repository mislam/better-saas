<script lang="ts">
	import LogOutIcon from "@lucide/svelte/icons/log-out"
	import SettingsIcon from "@lucide/svelte/icons/settings"

	import { authClient } from "#lib/auth/client.ts"
	import AppearanceStrip from "#lib/components/theme/appearance-strip.svelte"
	import type { AppearancePreference } from "#lib/components/theme/init.ts"
	import {
		appearancePreference,
		resetAppearance,
		setAppearance,
	} from "#lib/components/theme/state.svelte.ts"
	import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.js"
	import { goto } from "$app/navigation"
	import { resolve } from "$app/paths"

	import type { AppUser } from "./app-nav.ts"
	import { appSidebarRowClasses } from "./app-sidebar-item.ts"
	import { userInitial } from "./user-initial.ts"

	let { user }: { user: AppUser } = $props()

	const settingsPath = resolve("/(app)/settings/profile")

	const appearance = $derived(appearancePreference.current)

	function onAppearanceChange(value: AppearancePreference): void {
		if (value === "system") resetAppearance()
		else setAppearance(value)
	}

	async function openSettings(): Promise<void> {
		await goto(settingsPath)
	}

	async function signOut(): Promise<void> {
		await authClient.signOut()
		await goto(resolve("/(auth)/login"))
	}
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={appSidebarRowClasses({ class: "text-left" })}>
		<span
			class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
			aria-hidden="true"
		>
			{userInitial(user.name, user.email)}
		</span>
		<span class="min-w-0 flex-1 truncate">{user.name}</span>
		<span class="sr-only">Account menu</span>
	</DropdownMenu.Trigger>
	<DropdownMenu.Content side="top" class="w-56">
		<DropdownMenu.Label class="px-2 py-1.5 font-normal text-foreground">
			<span class="block truncate text-base text-foreground">{user.name}</span>
			<span class="block truncate text-base font-normal text-muted-foreground">{user.email}</span>
		</DropdownMenu.Label>
		<div class="flex justify-start px-2 pb-2">
			<AppearanceStrip value={appearance} onChange={onAppearanceChange} />
		</div>
		<DropdownMenu.Separator />
		<DropdownMenu.Item onSelect={openSettings}>
			<SettingsIcon />
			Settings
		</DropdownMenu.Item>
		<DropdownMenu.Item onSelect={signOut}>
			<LogOutIcon />
			Sign out
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
