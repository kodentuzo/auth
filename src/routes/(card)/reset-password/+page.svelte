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
	<title>Set a new password · Kodentuzo</title>
</svelte:head>

<Card.Root>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Set a new password</Card.Title>
		<Card.Description>Choose a password you don't use anywhere else</Card.Description>
	</Card.Header>
	<Card.Content>
		<form {onsubmit}>
			<Field.Group>
				<Field.Field>
					<Field.Label for="password">New password</Field.Label>
					<Input
						id="password"
						name="password"
						type="password"
						autocomplete="new-password"
						minlength={8}
						required
					/>
					<Field.Description>Must be at least 8 characters long.</Field.Description>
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
					/>
				</Field.Field>
				<Field.Field>
					<Button type="submit">Save password</Button>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>
