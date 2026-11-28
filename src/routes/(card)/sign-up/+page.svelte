<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { authClient } from '#lib/auth-client.js';

	let username = $state('');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let error = $state('');
	let pending = $state(false);

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		error = '';

		if (password !== confirmPassword) {
			error = 'The passwords do not match.';
			return;
		}

		pending = true;

		// The full name is added later, on the profile page.
		const result = await authClient.signUp.email({ name: '', username, email, password });

		pending = false;

		if (result.error) {
			error = result.error.message ?? 'Could not create the account.';
			return;
		}

		// Someone an app sent here is on their way back to it already.
		if ((result.data as { redirect?: boolean } | null)?.redirect) return;

		// Signing up also signs in. Reload the server data, so the guard sees the session.
		await goto('/', { invalidateAll: true });
	}
</script>

<svelte:head>
	<title>Sign up · Kodentuzo</title>
</svelte:head>

<Card.Root>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Create your account</Card.Title>
		<Card.Description>One account for everything on Kodentuzo</Card.Description>
	</Card.Header>
	<Card.Content>
		<form {onsubmit}>
			<Field.Group>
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
					/>
					<Field.Description>Lowercase letters, digits and hyphens.</Field.Description>
				</Field.Field>
				<Field.Field>
					<Field.Label for="email">Email</Field.Label>
					<Input
						id="email"
						name="email"
						type="email"
						autocomplete="email"
						placeholder="m@example.com"
						required
						bind:value={email}
					/>
				</Field.Field>
				<Field.Field>
					<Field.Field class="grid grid-cols-2 gap-4">
						<Field.Field>
							<Field.Label for="password">Password</Field.Label>
							<Input
								id="password"
								name="password"
								type="password"
								autocomplete="new-password"
								minlength={8}
								required
								bind:value={password}
							/>
						</Field.Field>
						<Field.Field>
							<Field.Label for="confirm-password">Confirm password</Field.Label>
							<Input
								id="confirm-password"
								name="confirm-password"
								type="password"
								autocomplete="new-password"
								minlength={8}
								required
								bind:value={confirmPassword}
							/>
						</Field.Field>
					</Field.Field>
					<Field.Description>Must be at least 8 characters long.</Field.Description>
				</Field.Field>
				<Field.Field>
					{#if error}
						<Field.Error>{error}</Field.Error>
					{/if}
					<Button type="submit" disabled={pending}>Create account</Button>
					<Field.Description class="text-center">
						Already have an account? <a href="/sign-in{page.url.search}">Sign in</a>
					</Field.Description>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>
