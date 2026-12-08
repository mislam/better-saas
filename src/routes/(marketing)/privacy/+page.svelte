<script lang="ts">
	import { appName } from "#lib/app.ts"
	import MarketingFooter from "#lib/components/layout/marketing-footer.svelte"
	import MarketingHeader from "#lib/components/layout/marketing-header.svelte"
	import MarketingShell from "#lib/components/layout/marketing-shell.svelte"
	import PageSection from "#lib/components/layout/page-section.svelte"
	import { accountHref } from "#lib/marketing/account-href.ts"
	import { resolve } from "$app/paths"

	import type { PageData } from "./$types"

	let { data }: { data: PageData } = $props()

	const account = $derived({ label: data.account.label, href: accountHref(data.account.href) })
	const start = $derived({ label: data.start.label, href: accountHref(data.start.href) })
</script>

<MarketingShell>
	{#snippet header()}
		<MarketingHeader
			logo={{ label: appName, href: resolve("/(marketing)") }}
			links={[{ label: "Product", href: resolve("/(marketing)") }]}
			login={account}
			primary={start}
			menuDescription="Privacy Policy"
		/>
	{/snippet}

	<PageSection>
		<div class="mx-auto flex max-w-(--width-reading) flex-col gap-4">
			<h2 class="text-2xl font-semibold tracking-tight">Privacy Policy</h2>
			<p class="text-base leading-normal">
				We store the name and email you submit when you create an account, a hash of the password,
				and we email you to verify that address or to reset the password.
			</p>
		</div>
	</PageSection>

	{#snippet footer()}
		<MarketingFooter
			brand={appName}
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
						{ label: "Terms", href: resolve("/(marketing)/terms") },
						{ label: "Privacy", href: resolve("/(marketing)/privacy") },
					],
				},
			]}
		/>
	{/snippet}
</MarketingShell>
