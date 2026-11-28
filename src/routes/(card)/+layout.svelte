<script lang="ts">
	import CardPage from '#lib/components/card-page.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<CardPage>
	{@render children()}
</CardPage>
