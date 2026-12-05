<script lang="ts">
	import MenuIcon from "@lucide/svelte/icons/menu"

	import { Button } from "#lib/components/ui/button/index.js"
	import * as Sheet from "#lib/components/ui/sheet/index.js"

	import SiteContainer from "./site-container.svelte"

	type Link = { href: string; label: string }

	let {
		logo,
		links,
		login,
		primary,
		menuDescription,
	}: {
		logo: Link
		links: Link[]
		login: Link
		primary: Link
		menuDescription?: string
	} = $props()
</script>

{#snippet navLinks(className: string)}
	{#each links as link (`${link.label}-${link.href}`)}
		<!-- eslint-disable svelte/no-navigation-without-resolve -- caller passes resolve() or a hash -->
		<a href={link.href} class={className}>{link.label}</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{/each}
{/snippet}

<header class="border-b border-border bg-background">
	<SiteContainer>
		<div class="flex h-16 items-center justify-between gap-4">
			<!-- eslint-disable svelte/no-navigation-without-resolve -- caller passes resolve() -->
			<a href={logo.href} class="text-base font-semibold tracking-tight">{logo.label}</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
			<nav class="hidden items-center gap-6 lg:flex">
				{@render navLinks("text-sm text-muted-foreground hover:text-foreground")}
				<Button href={login.href} variant="outline" pill>{login.label}</Button>
				<Button href={primary.href} pill>{primary.label}</Button>
			</nav>
			<div class="lg:hidden">
				<Sheet.Root>
					<Sheet.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="outline" size="icon" aria-label="Open menu">
								<MenuIcon />
							</Button>
						{/snippet}
					</Sheet.Trigger>
					<Sheet.Content side="left">
						<Sheet.Header>
							<Sheet.Title>Menu</Sheet.Title>
							{#if menuDescription}
								<Sheet.Description>{menuDescription}</Sheet.Description>
							{/if}
						</Sheet.Header>
						<nav class="flex flex-col gap-3 px-4">
							{@render navLinks("text-base text-foreground")}
							<Button href={login.href} variant="outline" pill>{login.label}</Button>
							<Button href={primary.href} pill>{primary.label}</Button>
						</nav>
					</Sheet.Content>
				</Sheet.Root>
			</div>
		</div>
	</SiteContainer>
</header>
