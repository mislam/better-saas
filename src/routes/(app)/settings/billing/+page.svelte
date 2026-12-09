<script lang="ts">
	import { canStartCheckout } from "#lib/billing/can-start-checkout.ts"
	import {
		subscriptionStatusLabel,
		subscriptionStatusTextClass,
	} from "#lib/billing/status-label.ts"
	import { subscriptionScheduleMessage } from "#lib/billing/subscription-schedule-message.ts"
	import SettingsPanel from "#lib/components/layout/settings-panel.svelte"
	import { pushToast } from "#lib/components/toast/index.ts"
	import { Button } from "#lib/components/ui/button/index.js"
	import { cn } from "#lib/components/ui/utils.ts"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	const status = $derived(data.status?.subscriptionStatus)
	const statusLabel = $derived(subscriptionStatusLabel(status))
	const statusClass = $derived(subscriptionStatusTextClass(status))
	const scheduleMessage = $derived(
		data.status
			? subscriptionScheduleMessage({
					subscriptionStatus: data.status.subscriptionStatus,
					currentPeriodEnd: data.status.currentPeriodEnd,
					cancelAtPeriodEnd: data.status.cancelAtPeriodEnd,
					endedAt: data.status.endedAt,
				})
			: null,
	)
	const showStatusBesidePlan = $derived(Boolean(statusLabel && !scheduleMessage))
	const actionError = $derived(form && "error" in form ? form.error : null)
	const showSubscribe = $derived(canStartCheckout(data.status?.subscriptionStatus))
	const panelTitleClass = $derived(data.status?.planName ? "text-muted-foreground" : undefined)

	let checkoutToastShown = false

	$effect(() => {
		const notice = data.checkoutNotice
		if (!notice || checkoutToastShown) return
		checkoutToastShown = true
		if (notice === "success") {
			pushToast({ message: "Checkout complete. Status updates after Stripe confirms payment." })
		} else {
			pushToast({ message: "Checkout was canceled." })
		}
	})
</script>

<SettingsPanel title="Current plan" titleClass={panelTitleClass}>
	<div class="flex flex-col gap-3">
		{#if data.status?.planName}
			<p class="text-sm">
				<span class="font-semibold text-foreground">{data.status.planName}</span>
				{#if showStatusBesidePlan}
					<span class="text-muted-foreground">·</span>
					<span class={cn("font-medium", statusClass)}>{statusLabel}</span>
				{/if}
			</p>
		{:else if statusLabel && !scheduleMessage}
			<p class={cn("text-sm font-medium", statusClass)}>{statusLabel}</p>
		{:else if !scheduleMessage}
			<p class="text-sm text-muted-foreground">
				Subscribe to a plan. You can change or cancel anytime.
			</p>
		{/if}

		{#if scheduleMessage}
			<p class="text-sm text-muted-foreground">{scheduleMessage}</p>
		{/if}

		{#if actionError}
			<p class="text-sm text-destructive">{actionError}</p>
		{/if}

		<div class="flex flex-wrap gap-3 pt-1">
			{#each data.plans as plan (plan.priceId)}
				{#if showSubscribe}
					<form method="post" action="?/checkout">
						<input type="hidden" name="priceId" value={plan.priceId} />
						<Button type="submit">Subscribe to {plan.name}</Button>
					</form>
				{/if}
			{/each}

			{#if data.hasStripeCustomer}
				<form method="post" action="?/portal">
					<Button type="submit" variant="outline">Manage in Stripe</Button>
				</form>
			{/if}
		</div>
	</div>
</SettingsPanel>
