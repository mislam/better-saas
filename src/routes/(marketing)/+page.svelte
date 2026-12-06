<script lang="ts">
	import MarketingFooter from "#lib/components/layout/marketing-footer.svelte"
	import MarketingHeader from "#lib/components/layout/marketing-header.svelte"
	import MarketingShell from "#lib/components/layout/marketing-shell.svelte"
	import PageSection from "#lib/components/layout/page-section.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import * as Card from "#lib/components/ui/card/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { accountHref } from "#lib/marketing/account-href.ts"
	import { resolve } from "$app/paths"

	import type { PageData } from "./$types"

	let { data }: { data: PageData } = $props()

	const features = [
		{
			title: "Ship the product",
			body: "Pages use the same shells, type, and components. Color stays in the theme.",
		},
		{
			title: "Read at 18px",
			body: "Marketing paragraphs stay one size. Headlines grow with the viewport.",
		},
		{
			title: "Sign in once",
			body: "The login layout is a single column until the screen is wide enough for a brand panel.",
		},
	]

	const logos = ["Northwind", "Acme", "Lumen", "Harbor"]

	const account = $derived({ label: data.account.label, href: accountHref(data.account.href) })
	const start = $derived({ label: data.start.label, href: accountHref(data.start.href) })
</script>

<MarketingShell>
	{#snippet header()}
		<MarketingHeader
			logo={{ label: "Better SaaS", href: resolve("/(marketing)") }}
			links={[
				{ label: "Product", href: "#features" },
				{ label: "Foundations", href: resolve("/demo/ui") },
			]}
			login={account}
			primary={start}
			menuDescription="Marketing pages"
		/>
	{/snippet}

	<PageSection variant="brand" pad="hero">
		<div class="mx-auto flex max-w-(--width-reading) flex-col items-center gap-6 text-center">
			<Text variant="display">Build something people finish</Text>
			<Text variant="lead">
				A marketing page and a login page that share one layout system, from phone width up.
			</Text>
			<form class="flex w-full flex-col gap-3 sm:flex-row" action={start.href}>
				<Input name="idea" placeholder="Describe what you want to ship" class="bg-background" />
				<Button type="submit" pill>{start.label}</Button>
			</form>
		</div>
	</PageSection>

	<PageSection id="features">
		<div class="flex flex-col gap-10">
			<div class="max-w-(--width-reading)">
				<Text variant="heading">One system for every page</Text>
				<Text variant="lead" class="mt-3">
					Sections, cards, and controls come from the same set. A new screen does not pick its own
					palette.
				</Text>
			</div>
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each features as feature (feature.title)}
					<Card.Root class="rounded-2xl">
						<Card.Header>
							<Card.Title>{feature.title}</Card.Title>
							<Card.Description>{feature.body}</Card.Description>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>
		</div>
	</PageSection>

	<PageSection variant="muted">
		<div class="flex flex-col gap-6">
			<Text variant="eyebrow">Teams</Text>
			<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each logos as logo (logo)}
					<li class="rounded-2xl border border-border bg-card px-4 py-6 text-center">
						<Text variant="small">{logo}</Text>
					</li>
				{/each}
			</ul>
		</div>
	</PageSection>

	<PageSection variant="brand">
		<div class="mx-auto flex max-w-(--width-reading) flex-col items-center gap-4 text-center">
			<Text variant="heading">Ready when you are</Text>
			<Text variant="lead">Sign in to open the app.</Text>
			<Button href={start.href} pill size="lg">{start.label}</Button>
		</div>
	</PageSection>

	{#snippet footer()}
		<MarketingFooter
			brand="Better SaaS"
			columns={[
				{
					title: "Product",
					links: [
						{ label: "Home", href: resolve("/(marketing)") },
						{ label: account.label, href: account.href },
					],
				},
				{
					title: "Resources",
					links: [
						{ label: "Foundations", href: resolve("/demo/ui") },
						{ label: "Terms", href: resolve("/(marketing)/terms") },
						{ label: "Privacy", href: resolve("/(marketing)/privacy") },
					],
				},
			]}
		/>
	{/snippet}
</MarketingShell>
