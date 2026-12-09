<script lang="ts">
	import AppPageHeader from "#lib/components/layout/app-page-header.svelte"
	import SettingsSectionNav from "#lib/components/layout/settings-section-nav.svelte"

	import type { LayoutProps } from "./$types"

	let { data, children }: LayoutProps = $props()
</script>

<AppPageHeader title="Settings" />
<SettingsSectionNav showBilling={data.billing} />
<div class="flex max-w-lg flex-col gap-6">
	{@render children()}
</div>
