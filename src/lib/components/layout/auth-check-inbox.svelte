<script lang="ts">
	import { webmailInbox } from "#lib/auth/webmail-url.ts"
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
	<p class="text-base leading-normal text-muted-foreground">
		Open the verification link sent to your email, then sign in.
	</p>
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
		<p class="text-center text-sm text-muted-foreground">
			Didn't get an email?
			<button type="submit" class="font-medium text-foreground underline underline-offset-4">
				Resend
			</button>
		</p>
		{#if resendNotice}
			<p class="text-center text-sm text-muted-foreground">We sent another verification link.</p>
		{/if}
		{#if resendError}
			<p class="text-center text-base leading-normal text-destructive">{resendError}</p>
		{/if}
	</form>
	<p class="text-center text-sm text-muted-foreground">
		<a
			href={resolve("/(auth)/login")}
			class="font-medium text-foreground underline underline-offset-4"
		>
			Back to log in
		</a>
	</p>
</div>
