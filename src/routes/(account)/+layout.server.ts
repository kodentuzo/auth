import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

// A server load makes every move into these pages ask the server first, including clicks on
// links. These pages are a person's own, so they need someone signed in.
export const load: LayoutServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/sign-in');

	const { name, email, image } = locals.user;
	// Chosen at sign-up, so it is always there.
	const username = locals.user.username ?? '';
	return { user: { name, username, email, image: image ?? null } };
};
