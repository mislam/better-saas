<script lang="ts">
	import { toastList } from "./state.svelte.ts"
	import ToastItem from "./toast-item.svelte"

	const items = $derived(toastList.current)
</script>

<div
	class="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-end gap-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
	aria-label="Notifications"
>
	{#each items as toast (toast.id)}
		<ToastItem {toast} />
	{/each}
</div>
