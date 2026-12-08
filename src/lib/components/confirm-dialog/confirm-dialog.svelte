<script lang="ts">
	import { AlertDialog } from "bits-ui"

	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { cn } from "#lib/components/ui/utils.ts"

	let {
		open = $bindable(false),
		title,
		description,
		cancelLabel = "Cancel",
		confirmLabel,
		destructive = false,
		confirming = $bindable(false),
		onConfirm,
	}: {
		open?: boolean
		title: string
		description?: string
		cancelLabel?: string
		confirmLabel: string
		destructive?: boolean
		confirming?: boolean
		onConfirm: () => void | boolean | Promise<void | boolean>
	} = $props()

	async function handleConfirm() {
		if (confirming) return
		confirming = true
		try {
			const result = await onConfirm()
			if (result !== false) open = false
		} finally {
			confirming = false
		}
	}
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Portal>
		<AlertDialog.Overlay
			class="fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
		/>
		<AlertDialog.Content
			class={cn(
				"fixed top-1/2 left-1/2 z-50 grid w-full max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-border bg-card p-6 text-base text-card-foreground shadow-lg outline-none",
				"data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
			)}
		>
			<div class="flex flex-col gap-2">
				<AlertDialog.Title>
					<Text class="font-semibold">{title}</Text>
				</AlertDialog.Title>
				{#if description}
					<AlertDialog.Description>
						<Text variant="small">{description}</Text>
					</AlertDialog.Description>
				{/if}
			</div>
			<div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
				<AlertDialog.Cancel>
					{#snippet child({ props })}
						<Button {...props} variant="outline" disabled={confirming}>{cancelLabel}</Button>
					{/snippet}
				</AlertDialog.Cancel>
				<Button
					type="button"
					variant={destructive ? "destructive" : "default"}
					disabled={confirming}
					onclick={handleConfirm}
				>
					{confirmLabel}
				</Button>
			</div>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
