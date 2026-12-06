<script lang="ts">
	import MarketingFooter from "#lib/components/layout/marketing-footer.svelte"
	import MarketingHeader from "#lib/components/layout/marketing-header.svelte"
	import MarketingShell from "#lib/components/layout/marketing-shell.svelte"
	import PageSection from "#lib/components/layout/page-section.svelte"
	import Text from "#lib/components/text.svelte"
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
			logo={{ label: "Better SaaS", href: resolve("/(marketing)") }}
			links={[
				{ label: "Product", href: resolve("/(marketing)") },
				{ label: "Foundations", href: resolve("/demo/ui") },
			]}
			login={account}
			primary={start}
			menuDescription="Privacy Policy"
		/>
	{/snippet}

	<PageSection>
		<div class="mx-auto flex max-w-(--width-reading) flex-col gap-4">
			<Text variant="heading">Privacy Policy</Text>
			<Text variant="body">
				We store the name and email you submit when you create an account, a hash of the password,
				and we email you to verify that address or to reset the password.
			</Text>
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
						{ label: "Terms", href: resolve("/(marketing)/terms") },
						{ label: "Privacy", href: resolve("/(marketing)/privacy") },
					],
				},
			]}
		/>
	{/snippet}
</MarketingShell>
