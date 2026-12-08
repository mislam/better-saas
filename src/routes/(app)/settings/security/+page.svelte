<script lang="ts">
	import PasswordField from "#lib/components/layout/password-field.svelte"
	import SettingsGoogleAccount from "#lib/components/layout/settings-google-account.svelte"
	import SettingsPanel from "#lib/components/layout/settings-panel.svelte"
	import Text from "#lib/components/text.svelte"
	import { pushToast } from "#lib/components/toast/index.ts"
	import { Button } from "#lib/components/ui/button/index.js"
	import { enhance } from "$app/forms"

	import type { ActionData, PageData } from "./$types"

	let { data, form }: { data: PageData; form: ActionData } = $props()

	let currentPassword = $state("")
	let newPassword = $state("")

	const passwordError = $derived(
		form && "passwordForm" in form && form.passwordForm === "change" && "passwordError" in form
			? form.passwordError
			: null,
	)
</script>

{#if data.hasPassword}
	<SettingsPanel title="Password" description="Choose a strong password you do not use elsewhere.">
		<form
			method="post"
			action="?/changePassword"
			class="flex flex-col gap-4"
			use:enhance={() => {
				return async ({ result, update }) => {
					await update()
					if (
						result.type === "success" &&
						result.data &&
						"passwordSuccess" in result.data &&
						result.data.passwordSuccess
					) {
						pushToast({ message: "Your password was updated" })
						currentPassword = ""
						newPassword = ""
					}
				}
			}}
		>
			<PasswordField
				id="current-password"
				name="currentPassword"
				label="Current password"
				autocomplete="current-password"
				size="default"
				bind:value={currentPassword}
			/>
			<PasswordField
				id="new-password"
				name="newPassword"
				label="New password"
				autocomplete="new-password"
				size="default"
				rules
				bind:value={newPassword}
			/>
			{#if passwordError}
				<Text class="text-destructive">{passwordError}</Text>
			{/if}
			<div>
				<Button type="submit">Update password</Button>
			</div>
		</form>
	</SettingsPanel>
{/if}

{#if data.google}
	<SettingsPanel title="Connected accounts" description="Sign-in methods linked to your account.">
		<SettingsGoogleAccount linked={data.googleLinked} accountId={data.googleAccountId} />
	</SettingsPanel>
{/if}
