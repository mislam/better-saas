<script lang="ts">
	import AppPageHeader from "#lib/components/layout/app-page-header.svelte"
	import Text from "#lib/components/text.svelte"

	import type { PageProps } from "./$types"

	let { data }: PageProps = $props()
</script>

<AppPageHeader title="Dashboard" />

<div class="flex flex-col gap-2">
	<Text>Signed in as {data.user.name}.</Text>
	<Text class="text-muted-foreground">This is where the product UI goes.</Text>
</div>
