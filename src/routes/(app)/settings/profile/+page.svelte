<script lang="ts">
	import SettingsPanel from "#lib/components/layout/settings-panel.svelte"
	import Text from "#lib/components/text.svelte"
	import { pushToast } from "#lib/components/toast/index.ts"
	import { Button } from "#lib/components/ui/button/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"
	import { enhance } from "$app/forms"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	const savedName = $derived(data.name ?? "")
	let nameDraft = $state("")

	$effect.pre(() => {
		const fromForm = form && "name" in form ? form.name : undefined
		nameDraft = fromForm ?? data.name ?? ""
	})

	const canSave = $derived(nameDraft.trim().length > 0 && nameDraft.trim() !== savedName.trim())

	const error = $derived(form && "error" in form ? form.error : null)
</script>

<SettingsPanel title="Display name" description="How your name appears in the app.">
	<form
		method="post"
		action="?/save"
		class="flex flex-col gap-4"
		use:enhance={() => {
			return async ({ result, update }) => {
				await update()
				if (
					result.type === "success" &&
					result.data &&
					"success" in result.data &&
					result.data.success
				) {
					pushToast({ message: "Your name was updated" })
				}
			}
		}}
	>
		<div class="flex flex-col gap-2">
			<Label for="name" class="sr-only">Display name</Label>
			<Input
				id="name"
				name="name"
				bind:value={nameDraft}
				autocomplete="name"
				aria-invalid={error ? true : undefined}
			/>
			{#if error}
				<Text class="text-destructive">{error}</Text>
			{/if}
		</div>
		<div>
			<Button type="submit" disabled={!canSave}>Save</Button>
		</div>
	</form>
</SettingsPanel>
