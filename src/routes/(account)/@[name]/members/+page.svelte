<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	// Stub: the people are made up.
	import { members } from '#lib/stub.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Stub: the form is here, but nothing is sent yet.
	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
	}
</script>

<svelte:head>
	<title>Members · {data.organization.name} · Kodentuzo</title>
</svelte:head>

<div class="flex w-full max-w-xl flex-col gap-6">
	<h1 class="text-xl font-semibold">Members</h1>

	<Card.Root>
		<Card.Header>
			<Card.Title>People</Card.Title>
			<Card.Description>Everyone in {data.organization.name}</Card.Description>
		</Card.Header>
		<Card.Content>
			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head>Name</Table.Head>
						<Table.Head>Email</Table.Head>
						<Table.Head class="text-end">Role</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each members as member (member.email)}
						<Table.Row>
							<Table.Cell class="font-medium">{member.name}</Table.Cell>
							<Table.Cell class="text-muted-foreground">{member.email}</Table.Cell>
							<Table.Cell class="text-end">
								<Badge variant="secondary">{member.role}</Badge>
							</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Invite someone</Card.Title>
			<Card.Description>They get a link to join {data.organization.name}</Card.Description>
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
							autocomplete="off"
							placeholder="m@example.com"
							required
						/>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Invite</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>
</div>
