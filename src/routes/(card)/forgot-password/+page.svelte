<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	let sent = $state(false);

	// Stub: no email is sent yet. The page only shows what comes after.
	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		sent = true;
	}
</script>

<svelte:head>
	<title>Forgot password · Kodentuzo</title>
</svelte:head>

<Card.Root>
	{#if sent}
		<Card.Header class="text-center">
			<Card.Title class="text-xl">Check your inbox</Card.Title>
			<Card.Description>
				If an account uses that email, a link to set a new password is on its way.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<Button href="/sign-in" variant="outline" class="w-full">Back to sign in</Button>
		</Card.Content>
	{:else}
		<Card.Header class="text-center">
			<Card.Title class="text-xl">Forgot your password?</Card.Title>
			<Card.Description>Enter your email and we'll send a link to set a new one</Card.Description>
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
						/>
					</Field.Field>
					<Field.Field>
						<Button type="submit">Send link</Button>
						<Field.Description class="text-center">
							Remembered it? <a href="/sign-in">Sign in</a>
						</Field.Description>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	{/if}
</Card.Root>
