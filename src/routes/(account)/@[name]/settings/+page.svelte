<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	// Stub: the people are made up.
	import { members } from '#lib/stub.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Ownership can go to anyone else in the organization.
	const others = members.filter((member) => member.role !== 'Owner');

	// Stub: the form is here, but nothing is sent yet.
	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
	}
</script>

<svelte:head>
	<title>Settings · {data.organization.name} · Kodentuzo</title>
</svelte:head>

<div class="flex w-full max-w-xl flex-col gap-6">
	<h1 class="text-xl font-semibold">Settings</h1>

	<Card.Root>
		<Card.Header>
			<Card.Title>Contact email</Card.Title>
			<Card.Description>Where notices about {data.organization.name} are sent</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="email">Email</Field.Label>
						<Input id="email" name="email" type="email" autocomplete="off" required />
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit">Save</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Transfer ownership</Card.Title>
			<Card.Description>
				Makes someone else the owner of {data.organization.name}. You stay in it as an admin.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form {onsubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="owner">New owner</Field.Label>
						<select
							id="owner"
							name="owner"
							required
							class="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
						>
							{#each others as person (person.email)}
								<option value={person.email}>{person.name} ({person.email})</option>
							{/each}
						</select>
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Button type="submit" variant="outline">Transfer</Button>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Delete organization</Card.Title>
			<Card.Description>
				Removes {data.organization.name} and everyone's membership in it for good.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<!-- Stub: nothing is deleted yet. -->
			<Button type="button" variant="destructive">Delete organization</Button>
		</Card.Content>
	</Card.Root>
</div>
