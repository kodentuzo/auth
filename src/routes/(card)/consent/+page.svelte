<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
</script>

<svelte:head>
	<title>Not allowed · Kodentuzo</title>
</svelte:head>

<!-- The apps that sign in through Auth are Kodentuzo's own and never ask for permission, so
     nobody should arrive here. If someone does, an app is set up wrong. -->
<Card.Root>
	<Card.Header class="text-center">
		<Card.Title class="text-xl">This app cannot sign you in</Card.Title>
		<Card.Description>It is not set up to use your Kodentuzo account.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Button href="/" class="w-full">Go to your account</Button>
	</Card.Content>
</Card.Root>
