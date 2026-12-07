<script lang="ts">
	import GoogleIcon from "#lib/components/icons/google-icon.svelte"
	import AuthShell from "#lib/components/layout/auth-shell.svelte"
	import Text from "#lib/components/text.svelte"
	import { Button, ButtonIcon } from "#lib/components/ui/button/index.js"
	import { Input } from "#lib/components/ui/input/index.js"
	import { Label } from "#lib/components/ui/label/index.js"
	import { Separator } from "#lib/components/ui/separator/index.js"
</script>

<AuthShell
	title="Log in"
	description="Use your email to continue. This sample does not sign you in."
>
	{#snippet brand()}
		<Text variant="heading">Your work, in one place</Text>
		<Text class="mt-3 text-muted-foreground">
			The brand panel is a theme surface. It follows light and dark without a second palette.
		</Text>
	{/snippet}

	<form class="flex flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
		<Button type="button" variant="outline" class="w-full" size="lg">
			<ButtonIcon position="start">
				<GoogleIcon />
			</ButtonIcon>
			Continue with Google
		</Button>
		<Button type="button" variant="outline" class="w-full" size="lg">Continue with GitHub</Button>
		<Button type="button" variant="outline" class="w-full" size="lg">Continue with Apple</Button>
		<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
			<Separator />
			<Text variant="eyebrow">Or</Text>
			<Separator />
		</div>
		<div class="flex flex-col gap-2">
			<Label for="email">Email</Label>
			<Input id="email" name="email" type="email" placeholder="you@example.com" size="lg" />
		</div>
		<Button type="submit" class="w-full" size="lg">Continue</Button>
	</form>
</AuthShell>
