<script lang="ts">
	import KeyRoundIcon from '@lucide/svelte/icons/key-round';
	import type { Snippet } from 'svelte';

	// The frame every sign-in page shares: the Kodentuzo mark above one centered column.
	let { children }: { children: Snippet } = $props();
</script>

<div class="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
	<div class="flex w-full max-w-sm flex-col gap-6">
		<a href="/" class="flex items-center gap-2 self-center font-medium">
			<div
				class="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground"
			>
				<KeyRoundIcon class="size-4" />
			</div>
			Kodentuzo
		</a>
		{@render children()}
	</div>
</div>
