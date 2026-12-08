<script lang="ts">
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right"
	import MenuIcon from "@lucide/svelte/icons/menu"

	import GoogleIcon from "#lib/components/icons/google-icon.svelte"
	import PasswordField from "#lib/components/layout/password-field.svelte"
	import SiteContainer from "#lib/components/layout/site-container.svelte"
	import AppearanceStrip from "#lib/components/theme/appearance-strip.svelte"
	import type { AppearancePreference } from "#lib/components/theme/init.ts"
	import {
		appearancePreference,
		resetAppearance,
		setAppearance,
	} from "#lib/components/theme/state.svelte.ts"
	import { pushToast } from "#lib/components/toast/index.ts"
	import { Button, ButtonIcon } from "#lib/components/ui/button/index.js"
	import * as Card from "#lib/components/ui/card/index.js"
	import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"
	import { Select } from "#lib/components/ui/select/index.js"
	import { Separator } from "#lib/components/ui/separator/index.js"
	import * as Sheet from "#lib/components/ui/sheet/index.js"
	import { resolve } from "$app/paths"

	const samples = [
		{ label: "Marketing", href: resolve("/demo/ui/marketing") },
		{ label: "Login", href: resolve("/demo/ui/login") },
	]

	let demoPassword = $state("")

	function onAppearanceChange(value: AppearancePreference) {
		if (value === "system") resetAppearance()
		else setAppearance(value)
	}
</script>

<SiteContainer>
	<div class="flex flex-col gap-12 py-16">
		<div class="flex max-w-(--width-reading) flex-col gap-3">
			<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">Foundations</p>
			<h1 class="text-3xl leading-[1.1] font-semibold tracking-tight md:text-4xl lg:text-5xl">
				Layout and type
			</h1>
			<p class="text-lg leading-relaxed text-muted-foreground">
				Follows the system theme until you choose light or dark. That choice is saved for the next
				visit.
			</p>
		</div>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Appearance</h2>
			<p class="max-w-(--width-reading) text-sm text-muted-foreground">
				The account menu uses this strip. Preference: {appearancePreference.current}.
			</p>
			<div class="w-56 rounded-lg border border-border bg-popover p-2 shadow-sm">
				<AppearanceStrip value={appearancePreference.current} onChange={onAppearanceChange} />
			</div>
		</section>

		<section class="flex max-w-(--width-reading) flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Type</h2>
			<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
				Marketing and auth
			</p>
			<h1 class="text-3xl leading-[1.1] font-semibold tracking-tight md:text-4xl lg:text-5xl">
				Display
			</h1>
			<h2 class="text-2xl font-semibold tracking-tight">Heading</h2>
			<p class="text-lg leading-relaxed text-muted-foreground">
				Lead is 18px. Only the hero opening line uses it.
			</p>
			<p class="text-base leading-normal">
				Body is 16px for marketing, auth, and standalone error pages.
			</p>
			<p class="text-sm text-muted-foreground">Small supporting text is 14px.</p>
			<p class="text-[0.6875rem] leading-snug text-muted-foreground">
				Footnote is 11px for legal lines and fine print.
			</p>
			<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">Eyebrow</p>
			<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">App</p>
			<h1 class="text-xl font-semibold tracking-tight">App page title</h1>
			<p class="text-xl font-semibold tracking-tight tabular-nums">122,616</p>
			<p class="text-sm leading-normal">App copy, sidebar, and cards use 14px.</p>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Buttons</h2>
			<div class="flex flex-wrap items-center gap-3">
				<Button>Default</Button>
				<Button size="lg">Large</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline" pill>Outline pill</Button>
				<Button variant="ghost">Ghost</Button>
				<Button variant="destructive">Destructive</Button>
				<Button variant="link">Link</Button>
				<Button pill size="lg">Primary pill</Button>
				<Button variant="outline" size="icon" aria-label="Icon">
					<MenuIcon />
				</Button>
				<Button variant="outline">
					<ButtonIcon position="start">
						<GoogleIcon />
					</ButtonIcon>
					Icon start
				</Button>
				<Button variant="outline">
					Next
					<ButtonIcon position="end">
						<ArrowRightIcon />
					</ButtonIcon>
				</Button>
			</div>
		</section>

		<section class="flex max-w-sm flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Password field</h2>
			<p class="text-sm text-muted-foreground">
				Show and hide toggle; optional strength rules for new passwords.
			</p>
			<PasswordField
				id="demo-password"
				label="Password"
				autocomplete="new-password"
				size="default"
				rules
				bind:value={demoPassword}
			/>
		</section>

		<section class="flex max-w-sm flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Field</h2>
			<Label for="sample-email">Email</Label>
			<Input id="sample-email" type="email" placeholder="you@example.com" />
			<Label for="sample-email-lg">Email, large</Label>
			<Input id="sample-email-lg" type="email" size="lg" placeholder="you@example.com" />
			<Label for="sample-plan">Plan</Label>
			<Select id="sample-plan">
				<option value="">Select</option>
				<option>Free</option>
				<option>Pro</option>
			</Select>
			<Label for="sample-plan-lg">Plan, large</Label>
			<Select id="sample-plan-lg" size="lg">
				<option value="">Select</option>
				<option>Free</option>
				<option>Pro</option>
			</Select>
		</section>

		<section class="flex max-w-sm flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Card</h2>
			<Card.Root>
				<Card.Header>
					<Card.Title>Card title</Card.Title>
					<Card.Description>A bordered group of content.</Card.Description>
					<Card.Action>
						<Button variant="outline" size="sm">Edit</Button>
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<p class="text-sm text-muted-foreground">Supporting text inside the card.</p>
				</Card.Content>
				<Card.Footer>
					<Button size="sm">Save</Button>
				</Card.Footer>
			</Card.Root>
		</section>

		<section class="flex max-w-sm flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Separator</h2>
			<p class="text-base leading-normal">Above</p>
			<Separator />
			<p class="text-base leading-normal">Below</p>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Sheet</h2>
			<p class="text-base leading-normal">
				A panel that slides in from the side. The marketing menu uses it.
			</p>
			<div class="flex">
				<Sheet.Root>
					<Sheet.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="outline">Open sheet</Button>
						{/snippet}
					</Sheet.Trigger>
					<Sheet.Content>
						<Sheet.Header>
							<Sheet.Title>Sheet</Sheet.Title>
							<Sheet.Description>Same panel as the mobile menu.</Sheet.Description>
						</Sheet.Header>
						<Sheet.Footer>
							<Button>Done</Button>
						</Sheet.Footer>
					</Sheet.Content>
				</Sheet.Root>
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Toast</h2>
			<p class="max-w-(--width-reading) text-sm text-muted-foreground">
				Bottom notifications after saves and other important events. Dismiss with close or after a
				reading-time timeout.
			</p>
			<div class="flex flex-wrap gap-3">
				<Button variant="outline" onclick={() => pushToast({ message: "Your name was updated" })}>
					Success
				</Button>
				<Button
					variant="outline"
					onclick={() => pushToast({ message: "Could not link Google.", variant: "error" })}
				>
					Error
				</Button>
				<Button
					variant="outline"
					onclick={() =>
						pushToast({
							message: "Your session will expire in ten minutes unless you continue.",
							variant: "info",
						})}
				>
					Info
				</Button>
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Dropdown menu</h2>
			<p class="text-base leading-normal">
				The account menu at the bottom of the app sidebar uses it.
			</p>
			<div class="flex">
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Button {...props} variant="outline">Open menu</Button>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content class="w-48">
						<DropdownMenu.Label>Label</DropdownMenu.Label>
						<DropdownMenu.RadioGroup value="one">
							<DropdownMenu.RadioItem value="one">Option one</DropdownMenu.RadioItem>
							<DropdownMenu.RadioItem value="two">Option two</DropdownMenu.RadioItem>
						</DropdownMenu.RadioGroup>
						<DropdownMenu.Separator />
						<DropdownMenu.Item>Item</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Samples</h2>
			<div class="flex flex-wrap gap-3">
				{#each samples as sample (sample.href)}
					<Button href={sample.href} variant="outline">{sample.label}</Button>
				{/each}
			</div>
		</section>
	</div>
</SiteContainer>
