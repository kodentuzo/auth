<script lang="ts">
	import AppSidebar from '#lib/components/app-sidebar.svelte';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	// Stub: the organization is made up. The person is the one signed in.
	import { organizations } from '#lib/stub.js';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	// Until someone adds their full name, their username stands in for it.
	const user = $derived({ ...data.user, name: data.user.name || data.user.username });
</script>

<Sidebar.Provider>
	<AppSidebar {user} {organizations} studioUrl={data.studioUrl} />
	<Sidebar.Inset>
		<header
			class="flex h-16 shrink-0 items-center gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
		>
			<Sidebar.Trigger class="-ms-1" />
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
			{@render children()}
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
