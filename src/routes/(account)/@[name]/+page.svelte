<script lang="ts">
	import OrganizationGeneral from '#lib/components/organization-general.svelte';
	import UserProfile from '#lib/components/user-profile.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

{#if data.account.kind === 'user'}
	<UserProfile />
{:else}
	<OrganizationGeneral organization={data.account} />
{/if}
