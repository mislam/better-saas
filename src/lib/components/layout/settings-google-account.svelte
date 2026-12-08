<script lang="ts">
	import { authClient } from "#lib/auth/client.ts"
	import { ConfirmDialog } from "#lib/components/confirm-dialog/index.ts"
	import GoogleIcon from "#lib/components/icons/google-icon.svelte"
	import Text from "#lib/components/text.svelte"
	import { pushToast } from "#lib/components/toast/index.ts"
	import { Button, ButtonIcon } from "#lib/components/ui/button/index.js"
	import { invalidateAll } from "$app/navigation"
	import { resolve } from "$app/paths"

	const linkPendingKey = "settings-google-link-pending"

	let {
		linked,
		accountId,
	}: {
		linked: boolean
		accountId: string | null
	} = $props()

	let linkLoading = $state(false)
	let unlinkOpen = $state(false)
	let unlinking = $state(false)
	let error = $state<string | null>(null)

	const securityPath = resolve("/(app)/settings/security")

	$effect(() => {
		if (typeof window === "undefined") return
		if (sessionStorage.getItem(linkPendingKey) !== "1") return
		sessionStorage.removeItem(linkPendingKey)
		if (linked) {
			pushToast({ message: "Google account linked" })
		}
	})

	async function linkGoogle() {
		if (linkLoading) return
		error = null
		linkLoading = true
		try {
			sessionStorage.setItem(linkPendingKey, "1")
			const result = await authClient.linkSocial({
				provider: "google",
				callbackURL: securityPath,
			})
			if (result.error) {
				sessionStorage.removeItem(linkPendingKey)
				const message = result.error.message ?? "Could not link Google."
				error = message
				pushToast({ message, variant: "error" })
				linkLoading = false
			}
		} catch {
			sessionStorage.removeItem(linkPendingKey)
			const message = "Could not link Google."
			error = message
			pushToast({ message, variant: "error" })
			linkLoading = false
		}
	}

	async function unlinkGoogle(): Promise<boolean> {
		if (!accountId) return false
		error = null
		try {
			const result = await authClient.unlinkAccount({ accountId })
			if (result.error) {
				const message = result.error.message ?? "Could not unlink Google."
				error = message
				pushToast({ message, variant: "error" })
				return false
			}
			await invalidateAll()
			pushToast({ message: "Google account unlinked" })
			return true
		} catch {
			const message = "Could not unlink Google."
			error = message
			pushToast({ message, variant: "error" })
			return false
		}
	}
</script>

<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
	<div class="flex flex-col gap-1">
		<Text class="font-medium">Google</Text>
		<Text variant="small">
			{linked ? "Linked to this account." : "Not linked."}
		</Text>
	</div>
	{#if linked && accountId}
		<Button
			type="button"
			variant="outline"
			disabled={unlinking}
			onclick={() => {
				unlinkOpen = true
			}}
		>
			Unlink
		</Button>
		<ConfirmDialog
			bind:open={unlinkOpen}
			bind:confirming={unlinking}
			title="Unlink Google account?"
			description="You will need to link Google again to sign in with it."
			confirmLabel="Unlink"
			destructive
			onConfirm={unlinkGoogle}
		/>
	{:else}
		<Button type="button" variant="outline" disabled={linkLoading} onclick={linkGoogle}>
			<ButtonIcon position="start">
				<GoogleIcon />
			</ButtonIcon>
			Link Google
		</Button>
	{/if}
</div>
{#if error}
	<Text class="text-destructive">{error}</Text>
{/if}
