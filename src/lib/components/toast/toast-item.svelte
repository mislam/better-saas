<script lang="ts">
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check"
	import InfoIcon from "@lucide/svelte/icons/info"
	import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert"
	import XIcon from "@lucide/svelte/icons/x"
	import { fly } from "svelte/transition"

	import Text from "#lib/components/text.svelte"
	import { cn } from "#lib/components/ui/utils.ts"

	import { toastVisibleDurationMs } from "./reading-duration.ts"
	import { dismissToast, type ToastRecord } from "./state.svelte.ts"

	let { toast }: { toast: ToastRecord } = $props()

	const statusRole = $derived(toast.variant === "error" ? "alert" : "status")

	$effect(() => {
		const id = toast.id
		const ms = toastVisibleDurationMs(toast.message)
		const timeout = setTimeout(() => dismissToast(id), ms)
		return () => clearTimeout(timeout)
	})
</script>

<div
	class="pointer-events-auto relative w-full max-w-sm rounded-xl border border-border bg-card py-3 pr-12 pl-4 shadow-lg ring-1 ring-border/40"
	role={statusRole}
	aria-live={toast.variant === "error" ? "assertive" : "polite"}
	in:fly={{ y: 16, duration: 200 }}
	out:fly={{ y: 8, duration: 150 }}
>
	<div class="flex items-start gap-3">
		{#if toast.variant === "success"}
			<CircleCheckIcon class="size-5 shrink-0 text-success" aria-hidden="true" />
		{:else if toast.variant === "error"}
			<TriangleAlertIcon class="size-5 shrink-0 text-destructive" aria-hidden="true" />
		{:else}
			<InfoIcon class="size-5 shrink-0 text-info" aria-hidden="true" />
		{/if}
		<Text class={cn("m-0 min-w-0 flex-1 leading-snug font-medium")}>
			{toast.message}
		</Text>
	</div>
	<button
		type="button"
		class="absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
		aria-label="Dismiss"
		onclick={() => dismissToast(toast.id)}
	>
		<XIcon class="size-4" aria-hidden="true" />
	</button>
</div>
