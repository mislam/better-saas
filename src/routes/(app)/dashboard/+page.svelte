<script lang="ts">
	import SiteContainer from "#lib/components/layout/site-container.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { enhance } from "$app/forms"

	import type { PageData } from "./$types"

	let { data }: { data: PageData } = $props()
</script>

<SiteContainer>
	<div class="flex max-w-(--width-reading) flex-col gap-6 py-16">
		<Text variant="heading">Dashboard</Text>
		<Text variant="body">Signed in as {data.user.name}.</Text>
		<form method="post" action="?/signOut" use:enhance>
			<Button type="submit" variant="outline">Sign out</Button>
		</form>
	</div>
</SiteContainer>
