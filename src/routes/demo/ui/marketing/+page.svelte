<script lang="ts">
	import { appName } from "#lib/app.ts"
	import MarketingFooter from "#lib/components/layout/marketing-footer.svelte"
	import MarketingHeader from "#lib/components/layout/marketing-header.svelte"
	import MarketingShell from "#lib/components/layout/marketing-shell.svelte"
	import PageSection from "#lib/components/layout/page-section.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import * as Card from "#lib/components/ui/card/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { resolve } from "$app/paths"

	const features = [
		{
			title: "Ship the product",
			body: "Pages use the same shells, type, and components. Color stays in the theme.",
		},
		{
			title: "Read at 16px",
			body: "Paragraphs stay one size. The hero grows with the viewport.",
		},
		{
			title: "Sign in once",
			body: "The login layout is a single column until the screen is wide enough for a brand panel.",
		},
	]

	const logos = ["Northwind", "Acme", "Lumen", "Harbor"]
	const login = { label: "Log in", href: resolve("/(auth)/login") }
</script>

<MarketingShell>
	{#snippet header()}
		<MarketingHeader
			logo={{ label: appName, href: resolve("/demo/ui/marketing") }}
			links={[
				{ label: "Product", href: "#features" },
				{ label: "Foundations", href: resolve("/demo/ui") },
			]}
			{login}
			primary={{ label: "Get started", href: login.href }}
			menuDescription="Marketing pages"
		/>
	{/snippet}

	<PageSection variant="brand" pad="hero">
		<div class="mx-auto flex max-w-(--width-reading) flex-col items-center gap-6 text-center">
			<Text variant="display">Build something people finish</Text>
			<Text variant="lead">
				A marketing page and a login page that share one layout system, from phone width up.
			</Text>
			<form class="flex w-full flex-col gap-3 sm:flex-row" action={resolve("/(auth)/login")}>
				<Input name="idea" placeholder="Describe what you want to ship" class="bg-background" />
				<Button type="submit" pill>Get started</Button>
			</form>
		</div>
	</PageSection>

	<PageSection id="features">
		<div class="flex flex-col gap-10">
			<div class="max-w-(--width-reading)">
				<Text variant="heading">One system for every page</Text>
				<Text class="mt-3 text-muted-foreground">
					Sections, cards, and controls come from the same set. A new screen does not pick its own
					palette.
				</Text>
			</div>
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each features as feature (feature.title)}
					<Card.Root>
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
					<li class="rounded-xl border border-border bg-card px-4 py-6 text-center">
						<Text variant="small">{logo}</Text>
					</li>
				{/each}
			</ul>
		</div>
	</PageSection>

	<PageSection variant="brand">
		<div class="mx-auto flex max-w-(--width-reading) flex-col items-center gap-4 text-center">
			<Text variant="heading">Ready when you are</Text>
			<Text class="text-muted-foreground">
				Open the sample login to see the split layout at large widths.
			</Text>
			<Button href={resolve("/(auth)/login")} pill size="lg">Log in</Button>
		</div>
	</PageSection>

	{#snippet footer()}
		<MarketingFooter
			brand={appName}
			columns={[
				{
					title: "Product",
					links: [
						{ label: "Marketing", href: resolve("/demo/ui/marketing") },
						{ label: "Log in", href: login.href },
					],
				},
				{
					title: "Resources",
					links: [{ label: "Foundations", href: resolve("/demo/ui") }],
				},
			]}
		/>
	{/snippet}
</MarketingShell>
