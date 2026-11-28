<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	// Stub: the form is here, but nothing is sent yet.
	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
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
			<Card.Description>
				The address you sign in with. A new one must be confirmed before it takes over.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="email">Email</Field.Label>
						<Input id="email" name="email" type="email" autocomplete="email" required />
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Change email</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Password</Card.Title>
			<Card.Description>Enter your current password to set a new one</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="current-password">Current password</Field.Label>
						<Input
							id="current-password"
							name="current-password"
							type="password"
							autocomplete="current-password"
							required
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
						/>
						<Field.Description>Must be at least 8 characters long.</Field.Description>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Change password</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Delete account</Card.Title>
			<Card.Description>
				Removes your account for good. You leave every organization you are in.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<!-- Stub: nothing is deleted yet. -->
			<Button type="button" variant="destructive">Delete account</Button>
		</Card.Content>
	</Card.Root>
</div>
