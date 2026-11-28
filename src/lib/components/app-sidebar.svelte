<script lang="ts">
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import UserRoundIcon from '@lucide/svelte/icons/user-round';
	import UsersRoundIcon from '@lucide/svelte/icons/users-round';
	import { page } from '$app/state';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import ContextSwitcher from './context-switcher.svelte';
	import type { ComponentProps } from 'svelte';

	// Studio's frame, with a switcher on top: the pages are about the person, or about one of
	// their organizations.
	let {
		ref = $bindable(null),
		collapsible = 'icon',
		user,
		organizations,
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & {
		user: ComponentProps<typeof ContextSwitcher>['user'];
		organizations: ComponentProps<typeof ContextSwitcher>['organizations'];
	} = $props();

	// The address says which one is being looked at: /organizations/acme and below is Acme.
	const current = $derived.by(() => {
		const slug = page.url.pathname.match(/^\/organizations\/([^/]+)/)?.[1];
		return organizations.find((organization) => organization.slug === slug) ?? null;
	});

	// Split by purpose. For a person: how they appear, and how they get in.
	// For an organization: what it is, and who is in it.
	const pages = $derived(
		current
			? [
					{ title: 'General', url: `/organizations/${current.slug}`, icon: SettingsIcon },
					{ title: 'People', url: `/organizations/${current.slug}/people`, icon: UsersRoundIcon }
				]
			: [
					{ title: 'Profile', url: '/', icon: UserRoundIcon },
					{ title: 'Security', url: '/security', icon: ShieldCheckIcon }
				]
	);
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
	<Sidebar.Header>
		<ContextSwitcher {user} {organizations} {current} />
	</Sidebar.Header>
	<Sidebar.Content>
		<Sidebar.Group>
			<Sidebar.Menu>
				{#each pages as item (item.title)}
					<Sidebar.MenuItem>
						<Sidebar.MenuButton
							tooltipContent={item.title}
							isActive={page.url.pathname === item.url}
						>
							{#snippet child({ props })}
								<a href={item.url} {...props}>
									<item.icon />
									<span>{item.title}</span>
								</a>
							{/snippet}
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
				{/each}
			</Sidebar.Menu>
		</Sidebar.Group>
	</Sidebar.Content>
	<Sidebar.Footer>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<!-- Stub: there is no session to end yet, so this only leads to the sign-in page. -->
				<Sidebar.MenuButton tooltipContent="Sign out">
					{#snippet child({ props })}
						<a href="/sign-in" {...props}>
							<LogOutIcon />
							<span>Sign out</span>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>
