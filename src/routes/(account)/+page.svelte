<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { authClient } from '#lib/auth-client.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// The form starts out as what is saved, and goes back to it when that changes.
	let name = $derived(data.user.name);
	let username = $derived(data.user.username);
	let error = $state('');
	let saved = $state(false);
	let pending = $state(false);

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		error = '';
		saved = false;
		pending = true;

		const result = await authClient.updateUser({ name: name.trim(), username });

		pending = false;

		if (result.error) {
			error = result.error.message ?? 'Could not save.';
			return;
		}

		// Reload the server data, so the sidebar shows the new name too.
		await invalidateAll();
		saved = true;
	}
</script>

<svelte:head>
	<title>Profile · Kodentuzo</title>
</svelte:head>

<div class="flex w-full max-w-xl flex-col gap-6">
	<h1 class="text-xl font-semibold">Profile</h1>

	<Card.Root>
		<Card.Header>
			<Card.Title>About you</Card.Title>
			<Card.Description>How you appear across Kodentuzo</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="name">Full name</Field.Label>
						<Input
							id="name"
							name="name"
							type="text"
							autocomplete="name"
							maxlength={100}
							bind:value={name}
							oninput={() => (saved = false)}
						/>
					</Field.Field>
					<Field.Field>
						<Field.Label for="username">Username</Field.Label>
						<Input
							id="username"
							name="username"
							type="text"
							autocomplete="username"
							autocapitalize="none"
							spellcheck="false"
							required
							bind:value={username}
							oninput={() => (saved = false)}
						/>
						<Field.Description>Lowercase letters, digits and hyphens.</Field.Description>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit" disabled={pending}>Save</Button>
						{#if error}
							<Field.Error>{error}</Field.Error>
						{:else if saved}
							<span class="text-sm text-muted-foreground">Saved.</span>
						{/if}
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>
</div>
