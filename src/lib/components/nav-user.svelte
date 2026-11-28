<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';

	// Who is signed in. Only shown for now; switching between accounts will open from here later.
	let { user }: { user: { name: string; email: string; image?: string | null } } = $props();

	// Up to two initials, shown when the user has no picture.
	const initials = $derived(
		user.name
			.split(/\s+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase())
			.join('')
	);
</script>

<Sidebar.Menu>
	<Sidebar.MenuItem>
		<Sidebar.MenuButton size="lg" tooltipContent={user.name}>
			{#snippet child({ props })}
				<a href="/" {...props}>
					<Avatar.Root class="size-8 rounded-lg">
						{#if user.image}
							<Avatar.Image src={user.image} alt={user.name} />
						{/if}
						<Avatar.Fallback class="rounded-lg">{initials}</Avatar.Fallback>
					</Avatar.Root>
					<div class="grid flex-1 text-start text-sm leading-tight">
						<span class="truncate font-medium">{user.name}</span>
						<span class="truncate text-xs">{user.email}</span>
					</div>
				</a>
			{/snippet}
		</Sidebar.MenuButton>
	</Sidebar.MenuItem>
</Sidebar.Menu>
