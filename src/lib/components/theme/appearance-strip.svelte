<script lang="ts">
	import MonitorIcon from "@lucide/svelte/icons/monitor"
	import MoonIcon from "@lucide/svelte/icons/moon"
	import SunIcon from "@lucide/svelte/icons/sun"

	import type { AppearancePreference } from "./init.ts"

	const options = [
		{ value: "system", label: "System", icon: MonitorIcon },
		{ value: "light", label: "Light", icon: SunIcon },
		{ value: "dark", label: "Dark", icon: MoonIcon },
	] as const

	/** w-9 segment plus gap-1 between segments (matches track padding); keep in sync with classes below. */
	const segmentStep = "2.5rem"

	let {
		value,
		onChange,
	}: {
		value: AppearancePreference
		onChange: (value: AppearancePreference) => void
	} = $props()

	const activeIndex = $derived(options.findIndex((option) => option.value === value))
</script>

<div
	class="relative inline-flex w-fit max-w-full shrink-0 gap-1 rounded-lg bg-popover-accent p-1"
	role="radiogroup"
	aria-label="Appearance"
>
	<span
		data-appearance-indicator=""
		aria-hidden="true"
		class="pointer-events-none absolute top-1 left-1 h-8 w-9 rounded-md bg-popover shadow-sm ring-1 ring-border/40 transition-transform duration-200 ease-out motion-reduce:transition-none"
		style:transform="translateX(calc({activeIndex} * {segmentStep}))"
	></span>
	{#each options as option (option.value)}
		<button
			type="button"
			role="radio"
			aria-checked={value === option.value}
			aria-label={option.label}
			class="relative z-10 flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:text-foreground aria-[checked=false]:hover:bg-border dark:aria-[checked=false]:hover:bg-background"
			onpointerdown={(event) => event.preventDefault()}
			onclick={() => onChange(option.value)}
		>
			<option.icon class="size-4 shrink-0" />
		</button>
	{/each}
</div>
