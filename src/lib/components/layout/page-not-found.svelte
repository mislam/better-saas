<script lang="ts">
	import SparklesIcon from "@lucide/svelte/icons/sparkles"

	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { resolve } from "$app/paths"
</script>

<div
	class="flex min-h-dvh flex-col items-center justify-center gap-8 bg-background px-4 py-16 text-center"
>
	<SparklesIcon class="size-10 text-muted-foreground" strokeWidth={1.25} aria-hidden="true" />
	<div class="flex max-w-md flex-col items-center gap-2">
		<Text variant="heading">Page not found</Text>
		<Text class="text-balance text-muted-foreground">
			The page you're looking for doesn't exist or has been moved.
		</Text>
	</div>
	<Button href={resolve("/(marketing)")} pill size="lg">Go home</Button>
</div>
