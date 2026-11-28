<script lang="ts">
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import UserRoundIcon from '@lucide/svelte/icons/user-round';
	import UsersRoundIcon from '@lucide/svelte/icons/users-round';
	import { page } from '$app/state';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import ContextSwitcher from './context-switcher.svelte';
	import NavUser from './nav-user.svelte';
	import type { ComponentProps } from 'svelte';

	// Studio's frame, with a switcher on top: the pages are about the person, or about one of
	// their organizations.
	let {
		ref = $bindable(null),
		collapsible = 'icon',
		user,
		organizations,
		studioUrl,
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & {
		user: ComponentProps<typeof ContextSwitcher>['user'] & ComponentProps<typeof NavUser>['user'];
		organizations: ComponentProps<typeof ContextSwitcher>['organizations'];
		// The Studio people come here from, for the way back.
		studioUrl: string;
	} = $props();

	// The address says which one is being looked at: /@acme and below is Acme.
	const current = $derived.by(() => {
		const slug = page.url.pathname.match(/^\/@([^/]+)/)?.[1];
		return organizations.find((organization) => organization.slug === slug) ?? null;
	});

	// The same pages for both, at the front for the person and under /@name for an organization.
	// An organization has one more: who is in it.
	const pages = $derived.by(() => {
		const base = current ? `/@${current.slug}` : '';
		return [
			{ title: 'Profile', url: base || '/', icon: UserRoundIcon },
			{ title: 'Settings', url: `${base}/settings`, icon: SettingsIcon },
			...(current ? [{ title: 'Members', url: `${base}/members`, icon: UsersRoundIcon }] : [])
		];
	});
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
	<Sidebar.Header>
		<ContextSwitcher {user} {organizations} {current} />
	</Sidebar.Header>
	<Sidebar.Content>
		<Sidebar.Group>
			<Sidebar.Menu>
				<!-- The way out: people arrive here from Studio and need a way back. -->
				<Sidebar.MenuItem>
					<Sidebar.MenuButton tooltipContent="Back to Studio">
						{#snippet child({ props })}
							<a href={studioUrl} {...props}>
								<ArrowLeftIcon />
								<span>Back to Studio</span>
							</a>
						{/snippet}
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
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
		<NavUser {user} />
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>
