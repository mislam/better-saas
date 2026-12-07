<script lang="ts">
	import { onboardingFields } from "#lib/app.ts"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"
	import { Select } from "#lib/components/ui/select/index.js"
	import { enhance } from "$app/forms"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	function valueFor(key: string) {
		return form?.values?.[key] ?? data.values[key] ?? ""
	}
</script>

<AuthShell title="Finish setup" description="A few details, then you can open the app.">
	<form method="post" action="?/save" class="flex flex-col gap-4" use:enhance>
		{#each onboardingFields as field (field.name)}
			<div class="flex flex-col gap-2">
				<Label for={field.name}>{field.label}</Label>
				{#if field.type === "list"}
					<Select
						id={field.name}
						name={field.name}
						size="lg"
						value={valueFor(field.name)}
						aria-invalid={form?.errors?.[field.name] ? true : undefined}
					>
						<option value="">Select</option>
						{#each field.values as option (option)}
							<option value={option}>{option}</option>
						{/each}
					</Select>
				{:else}
					<Input
						id={field.name}
						name={field.name}
						size="lg"
						value={valueFor(field.name)}
						autocomplete={field.name === "name" ? "name" : undefined}
						aria-invalid={form?.errors?.[field.name] ? true : undefined}
					/>
				{/if}
				{#if form?.errors?.[field.name]}
					<Text variant="small" class="text-destructive">{form.errors[field.name]}</Text>
				{/if}
			</div>
		{/each}
		<Button type="submit" class="w-full" size="lg">Continue</Button>
	</form>
</AuthShell>
