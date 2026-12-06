<script lang="ts">
	import { webmailInbox } from "#lib/auth/webmail-url.ts"
	import Text from "#lib/components/text.svelte"
	import { Button } from "#lib/components/ui/button/index.js"
	import { enhance } from "$app/forms"
	import { resolve } from "$app/paths"

	let {
		email,
		resent = false,
		resendError = null,
	}: {
		email: string
		resent?: boolean
		resendError?: string | null
	} = $props()

	const webmail = $derived(webmailInbox(email))
	let justResent = $state(false)

	const resendNotice = $derived(resent || justResent)
</script>

<div class="flex flex-col gap-4">
	<Text variant="lead" class="text-muted-foreground">
		Open the verification link sent to <span class="text-foreground">{email},</span>
		then sign in.
	</Text>
	{#if webmail}
		<Button
			href={webmail.url}
			variant="outline"
			size="lg"
			class="w-full"
			target="_blank"
			rel="noopener noreferrer"
		>
			Open {webmail.label}
		</Button>
	{/if}
	<Button href={resolve("/(auth)/login")} size="lg" class="w-full">I've verified my email</Button>
	<form
		method="post"
		action="?/resend"
		class="flex flex-col gap-2"
		use:enhance={() => {
			return async ({ result, update }) => {
				await update()
				if (result.type === "success") justResent = true
			}
		}}
	>
		<input type="hidden" name="email" value={email} />
		<Text variant="small" class="text-center text-muted-foreground">
			Didn't get an email?
			<button type="submit" class="font-medium text-foreground underline underline-offset-4">
				Resend
			</button>
		</Text>
		{#if resendNotice}
			<Text variant="small" class="text-center text-muted-foreground">
				We sent another verification link.
			</Text>
		{/if}
		{#if resendError}
			<Text variant="small" class="text-center text-destructive">{resendError}</Text>
		{/if}
	</form>
	<Text variant="small" class="text-center">
		<a
			href={resolve("/(auth)/login")}
			class="font-medium text-foreground underline underline-offset-4"
		>
			Back to log in
		</a>
	</Text>
</div>
