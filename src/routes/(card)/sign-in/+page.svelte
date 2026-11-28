<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { authClient } from '#lib/auth-client.js';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let pending = $state(false);

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		error = '';
		pending = true;

		const result = await authClient.signIn.email({ email, password });

		pending = false;

		if (result.error) {
			error = result.error.message ?? 'Could not sign in.';
			return;
		}

		// Someone an app sent here is on their way back to it already.
		if ((result.data as { redirect?: boolean } | null)?.redirect) return;

		// Reload the server data, so the guard sees the new session.
		await goto('/', { invalidateAll: true });
	}
</script>

<svelte:head>
	<title>Sign in · Kodentuzo</title>
</svelte:head>

<Card.Root>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Welcome back</Card.Title>
		<Card.Description>Sign in to your Kodentuzo account</Card.Description>
	</Card.Header>
	<Card.Content>
		<form {onsubmit}>
			<Field.Group>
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
					<div class="flex items-center">
						<Field.Label for="password">Password</Field.Label>
						<a href="/forgot-password" class="ms-auto text-sm underline-offset-4 hover:underline">
							Forgot your password?
						</a>
					</div>
					<Input
						id="password"
						name="password"
						type="password"
						autocomplete="current-password"
						required
						bind:value={password}
					/>
				</Field.Field>
				<Field.Field>
					{#if error}
						<Field.Error>{error}</Field.Error>
					{/if}
					<Button type="submit" disabled={pending}>Sign in</Button>
					<Field.Description class="text-center">
						Don't have an account? <a href="/sign-up{page.url.search}">Sign up</a>
					</Field.Description>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>
