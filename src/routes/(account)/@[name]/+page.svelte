<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Stub: the form is here, but nothing is sent yet.
	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
	}
</script>

<svelte:head>
	<title>{data.organization.name} · Kodentuzo</title>
</svelte:head>

<div class="flex w-full max-w-xl flex-col gap-6">
	<h1 class="text-xl font-semibold">Profile</h1>

	<Card.Root>
		<Card.Header>
			<Card.Title>About the organization</Card.Title>
			<Card.Description>How it appears across Kodentuzo</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="name">Name</Field.Label>
						<Input id="name" name="name" type="text" value={data.organization.name} required />
					</Field.Field>
					<Field.Field>
						<Field.Label for="slug">Slug</Field.Label>
						<Input id="slug" name="slug" type="text" value={data.organization.slug} disabled />
						<Field.Description>Used in addresses. It cannot be changed.</Field.Description>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Save</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>
</div>
