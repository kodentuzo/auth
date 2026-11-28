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
					/>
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
							/>
						</Field.Field>
					</Field.Field>
					<Field.Description>Must be at least 8 characters long.</Field.Description>
				</Field.Field>
				<Field.Field>
					<Button type="submit">Create account</Button>
					<Field.Description class="text-center">
						Already have an account? <a href="/sign-in">Sign in</a>
					</Field.Description>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>
