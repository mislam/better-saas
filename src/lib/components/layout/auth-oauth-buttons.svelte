<script lang="ts">
	import { authClient } from "#lib/auth/client.ts"
	import GoogleIcon from "#lib/components/icons/google-icon.svelte"
	import { Button, ButtonIcon } from "#lib/components/ui/button/index.js"
	import { Separator } from "#lib/components/ui/separator/index.js"
	import { resolve } from "$app/paths"

	let { google }: { google: boolean } = $props()

	let loading = $state(false)
	let error = $state<string | null>(null)

	async function continueWithGoogle() {
		if (loading) return
		error = null
		loading = true
		try {
			const result = await authClient.signIn.social({
				provider: "google",
				callbackURL: resolve("/(auth)/login"),
			})
			if (result.error) {
				error = result.error.message ?? "Could not continue with Google."
				loading = false
			}
		} catch {
			error = "Could not continue with Google."
			loading = false
		}
	}
</script>

{#if google}
	<Button
		type="button"
		variant="outline"
		class="w-full"
		size="lg"
		disabled={loading}
		onclick={continueWithGoogle}
	>
		<ButtonIcon position="start">
			<GoogleIcon />
		</ButtonIcon>
		Continue with Google
	</Button>
	{#if error}
		<p class="text-base leading-normal text-destructive">{error}</p>
	{/if}
	<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
		<Separator />
		<p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">Or</p>
		<Separator />
	</div>
{/if}
