<script lang="ts">
	import { authClient } from "#lib/auth/client.ts"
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

	function onAppearanceChange(value: string): void {
		if (value === "system") resetAppearance()
		else if (value === "light" || value === "dark") setAppearance(value)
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
		<DropdownMenu.Label>
			<span class="block truncate text-base text-foreground">{user.name}</span>
			<span class="block truncate font-normal">{user.email}</span>
		</DropdownMenu.Label>
		<DropdownMenu.Separator />
		<DropdownMenu.Label>Appearance</DropdownMenu.Label>
		<DropdownMenu.RadioGroup
			value={appearancePreference.current}
			onValueChange={onAppearanceChange}
		>
			<DropdownMenu.RadioItem value="light">Light</DropdownMenu.RadioItem>
			<DropdownMenu.RadioItem value="dark">Dark</DropdownMenu.RadioItem>
			<DropdownMenu.RadioItem value="system">System</DropdownMenu.RadioItem>
		</DropdownMenu.RadioGroup>
		<DropdownMenu.Separator />
		<DropdownMenu.Item onSelect={signOut}>Sign out</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
