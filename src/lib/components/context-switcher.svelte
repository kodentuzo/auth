<script lang="ts">
	import Building2Icon from '@lucide/svelte/icons/building-2';
	import CheckIcon from '@lucide/svelte/icons/check';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import UserRoundIcon from '@lucide/svelte/icons/user-round';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import { useSidebar } from '#lib/components/ui/sidebar/index.js';
	import { goto } from '$app/navigation';

	type Organization = { slug: string; name: string };

	// Switches what the pages are about: the person, or one of their organizations.
	// One flat list. The icon on each row says which kind it is.
	let {
		user,
		organizations,
		current
	}: {
		user: { name: string; username: string };
		organizations: Organization[];
		// The organization being looked at, or null when it is the person's own account.
		current: Organization | null;
	} = $props();
	const sidebar = useSidebar();
</script>

<Sidebar.Menu>
	<Sidebar.MenuItem>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Sidebar.MenuButton
						{...props}
						size="lg"
						class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
					>
						<div
							class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
						>
							{#if current}
								<Building2Icon class="size-4" />
							{:else}
								<UserRoundIcon class="size-4" />
							{/if}
						</div>
						<div class="grid flex-1 text-start text-sm leading-tight">
							<span class="truncate font-medium">{(current ?? user).name}</span>
							<span class="truncate text-xs">@{current ? current.slug : user.username}</span>
						</div>
						<ChevronsUpDownIcon class="ms-auto" />
					</Sidebar.MenuButton>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content
				class="w-(--bits-dropdown-menu-anchor-width) min-w-56 rounded-lg"
				align="start"
				side={sidebar.isMobile ? 'bottom' : 'right'}
				sideOffset={4}
			>
				<DropdownMenu.Item onSelect={() => goto(`/@${user.username}`)} class="gap-2 p-2">
					<div class="flex size-6 items-center justify-center rounded-md border">
						<UserRoundIcon class="size-3.5" />
					</div>
					<span class="truncate">{user.name}</span>
					{#if !current}
						<CheckIcon class="ms-auto size-4" />
					{/if}
				</DropdownMenu.Item>
				{#each organizations as organization (organization.slug)}
					<DropdownMenu.Item
						onSelect={() => goto(`/@${organization.slug}`)}
						class="gap-2 p-2"
					>
						<div class="flex size-6 items-center justify-center rounded-md border">
							<Building2Icon class="size-3.5" />
						</div>
						<span class="truncate">{organization.name}</span>
						{#if organization.slug === current?.slug}
							<CheckIcon class="ms-auto size-4" />
						{/if}
					</DropdownMenu.Item>
				{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</Sidebar.MenuItem>
</Sidebar.Menu>
