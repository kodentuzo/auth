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
						<Input id="name" name="name" type="text" autocomplete="name" />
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
						/>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Save</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>
</div>
