<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
</script>

<svelte:head>
	<title>Verify your email · Kodentuzo</title>
</svelte:head>

<Card.Root>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Check your inbox</Card.Title>
		<Card.Description>
			We sent you a link to confirm your email. Open it to finish creating your account.
		</Card.Description>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<!-- Stub: no email is sent yet, so this does nothing. -->
				<Button type="button" variant="outline">Send the link again</Button>
				<Field.Description class="text-center">
					Wrong address? <a href="/sign-up">Sign up again</a>
				</Field.Description>
			</Field.Field>
		</Field.Group>
	</Card.Content>
</Card.Root>
