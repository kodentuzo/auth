<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '#lib/auth-client.js';
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Changing the password.
	let currentPassword = $state('');
	let newPassword = $state('');
	let passwordError = $state('');
	let passwordSaved = $state(false);
	let passwordPending = $state(false);

	async function changePassword(event: SubmitEvent) {
		event.preventDefault();
		passwordError = '';
		passwordSaved = false;
		passwordPending = true;

		// Signing out everywhere else: whoever knew the old password is out with it.
		const result = await authClient.changePassword({
			currentPassword,
			newPassword,
			revokeOtherSessions: true
		});

		passwordPending = false;

		if (result.error) {
			passwordError = result.error.message ?? 'Could not change the password.';
			return;
		}

		currentPassword = '';
		newPassword = '';
		passwordSaved = true;
	}

	// Deleting the account, which asks for the password once more.
	let deleting = $state(false);
	let deletePassword = $state('');
	let deleteError = $state('');
	let deletePending = $state(false);

	async function deleteAccount(event: SubmitEvent) {
		event.preventDefault();
		deleteError = '';
		deletePending = true;

		const result = await authClient.deleteUser({ password: deletePassword });

		deletePending = false;

		if (result.error) {
			deleteError = result.error.message ?? 'Could not delete the account.';
			return;
		}

		await goto('/sign-in', { invalidateAll: true });
	}
</script>

<svelte:head>
	<title>Settings · Kodentuzo</title>
</svelte:head>

<div class="flex w-full max-w-xl flex-col gap-6">
	<h1 class="text-xl font-semibold">Settings</h1>

	<Card.Root>
		<Card.Header>
			<Card.Title>Email</Card.Title>
			<Card.Description>The address you sign in with</Card.Description>
		</Card.Header>
		<Card.Content>
			<Field.Group>
				<Field.Field>
					<Field.Label for="email">Email</Field.Label>
					<Input id="email" name="email" type="email" value={data.user.email} disabled />
					<!-- Stub: a new address has to be confirmed by a link sent to it, and Auth sends no
					     email yet. -->
					<Field.Description>It cannot be changed yet.</Field.Description>
				</Field.Field>
			</Field.Group>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Password</Card.Title>
			<Card.Description>
				Enter your current password to set a new one. You are signed out everywhere else.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form onsubmit={changePassword}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="current-password">Current password</Field.Label>
						<Input
							id="current-password"
							name="current-password"
							type="password"
							autocomplete="current-password"
							required
							bind:value={currentPassword}
						/>
					</Field.Field>
					<Field.Field>
						<Field.Label for="new-password">New password</Field.Label>
						<Input
							id="new-password"
							name="new-password"
							type="password"
							autocomplete="new-password"
							minlength={8}
							required
							bind:value={newPassword}
						/>
						<Field.Description>Must be at least 8 characters long.</Field.Description>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit" disabled={passwordPending}>Change password</Button>
						{#if passwordError}
							<Field.Error>{passwordError}</Field.Error>
						{:else if passwordSaved}
							<span class="text-sm text-muted-foreground">Changed.</span>
						{/if}
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Delete account</Card.Title>
			<Card.Description>Removes your account for good.</Card.Description>
		</Card.Header>
		<Card.Content>
			<Button type="button" variant="destructive" onclick={() => (deleting = true)}>
				Delete account
			</Button>
		</Card.Content>
	</Card.Root>
</div>

<AlertDialog.Root
	open={deleting}
	onOpenChange={(open) => {
		if (!open) {
			deleting = false;
			deletePassword = '';
			deleteError = '';
		}
	}}
>
	<AlertDialog.Content>
		<form onsubmit={deleteAccount} class="contents">
			<AlertDialog.Header>
				<AlertDialog.Title>Delete your account?</AlertDialog.Title>
				<AlertDialog.Description>
					This cannot be undone. Enter your password to go ahead.
				</AlertDialog.Description>
			</AlertDialog.Header>
			<Field.Field>
				<Field.Label for="delete-password">Password</Field.Label>
				<Input
					id="delete-password"
					name="delete-password"
					type="password"
					autocomplete="current-password"
					required
					bind:value={deletePassword}
				/>
				{#if deleteError}
					<Field.Error>{deleteError}</Field.Error>
				{/if}
			</Field.Field>
			<AlertDialog.Footer>
				<AlertDialog.Cancel type="button">Cancel</AlertDialog.Cancel>
				<Button type="submit" variant="destructive" disabled={deletePending}>
					Delete account
				</Button>
			</AlertDialog.Footer>
		</form>
	</AlertDialog.Content>
</AlertDialog.Root>
