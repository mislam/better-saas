<script lang="ts">
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"

	let {
		email = $bindable(""),
		confirmed = false,
		autofocus = false,
		submitName = false,
		onEdit,
	}: {
		email?: string
		confirmed?: boolean
		autofocus?: boolean
		submitName?: boolean
		onEdit?: () => void
	} = $props()
</script>

{#if confirmed}
	<div class="flex flex-col gap-2">
		<Label for="email-display">Email</Label>
		<div class="relative">
			<Input
				id="email-display"
				type="email"
				value={email}
				readonly
				disabled
				tabindex={-1}
				size="lg"
				class="pr-[4.5rem]"
			/>
			<button
				type="button"
				class="absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline"
				onclick={onEdit}
			>
				Edit
			</button>
		</div>
	</div>
{:else}
	<div class="flex flex-col gap-2">
		<Label for="email">Email</Label>
		<Input
			id="email"
			type="email"
			autocomplete="email"
			placeholder="Email"
			name={submitName ? "email" : undefined}
			required
			{autofocus}
			size="lg"
			bind:value={email}
		/>
	</div>
{/if}
