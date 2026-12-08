<script lang="ts">
	import AppPageHeader from "#lib/components/layout/app-page-header.svelte"

	import type { PageProps } from "./$types"

	let { data }: PageProps = $props()
</script>

<AppPageHeader title="Home" />

<div class="flex flex-col gap-2">
	<p class="text-sm leading-normal">Signed in as {data.user.name}.</p>
	<p class="text-sm text-muted-foreground">This is where the product UI goes.</p>
</div>
