<script lang="ts">
	import { page } from '$app/state';
	import CardPage from '#lib/components/card-page.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
</script>

<svelte:head>
	<title>Something went wrong · Kodentuzo</title>
</svelte:head>

<CardPage>
	<Card.Root>
		<Card.Header class="text-center">
			<Card.Title class="text-xl">
				{page.status === 404 ? 'This link does not work' : 'Something went wrong'}
			</Card.Title>
			<Card.Description>
				{page.status === 404
					? 'The link is invalid or has expired.'
					: (page.error?.message ?? 'Try again in a moment.')}
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<Button href="/sign-in" class="w-full">Go to sign in</Button>
		</Card.Content>
	</Card.Root>
</CardPage>
