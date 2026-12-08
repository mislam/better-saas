<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check"
	import CircleIcon from "@lucide/svelte/icons/circle"
	import EyeIcon from "@lucide/svelte/icons/eye"
	import EyeOffIcon from "@lucide/svelte/icons/eye-off"
	import type { Snippet } from "svelte"

	import { passwordRuleStatuses } from "#lib/auth/password.ts"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"

	let {
		id,
		label,
		autocomplete,
		autofocus = false,
		name = "password",
		size = "lg",
		rules = false,
		value = $bindable(""),
		labelExtra,
	}: {
		id: string
		label: string
		name?: string
		autocomplete: "current-password" | "new-password"
		autofocus?: boolean
		size?: "default" | "lg"
		rules?: boolean
		value?: string
		labelExtra?: Snippet
	} = $props()

	let visible = $state(false)
	const ruleStatuses = $derived(rules ? passwordRuleStatuses(value) : [])
</script>

<div class="flex flex-col gap-2">
	<div class="flex items-center justify-between gap-3">
		<Label for={id}>{label}</Label>
		{#if labelExtra}
			{@render labelExtra()}
		{/if}
	</div>
	<div class="relative">
		<Input
			{id}
			{name}
			type={visible ? "text" : "password"}
			{autocomplete}
			placeholder="Password"
			required
			{autofocus}
			{size}
			bind:value
			class="pr-11"
		/>
		<button
			type="button"
			class="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground outline-none hover:text-foreground"
			aria-label={visible ? "Hide password" : "Show password"}
			onclick={() => (visible = !visible)}
		>
			{#if visible}
				<EyeOffIcon class="size-4" />
			{:else}
				<EyeIcon class="size-4" />
			{/if}
		</button>
	</div>
	{#if rules}
		<div class="text-sm text-muted-foreground">
			<p>Password must contain</p>
			<ul class="flex flex-col gap-1.5 pt-1">
				{#each ruleStatuses as rule (rule.label)}
					<li class="flex items-center gap-2">
						{#if rule.met}
							<CheckIcon class="size-3.5 shrink-0 text-foreground" aria-hidden="true" />
							<span class="text-foreground">{rule.label}</span>
						{:else}
							<CircleIcon class="size-3.5 shrink-0 stroke-3" aria-hidden="true" />
							<span>{rule.label}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>
