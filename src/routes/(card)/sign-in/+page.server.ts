import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Someone who is signed in has no use for this page.
export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(303, '/');
};
