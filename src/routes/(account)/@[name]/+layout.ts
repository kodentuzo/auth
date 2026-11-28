import { error, redirect } from '@sveltejs/kit';
import { organizations } from '#lib/stub.js';
import type { LayoutLoad } from './$types';

// An organization is found at its name: /@acme. People share the same set of names, but a
// person's own pages are at the front, so their own name leads there.
// Stub: an organization is looked up in made-up data.
export const load: LayoutLoad = async ({ params, parent }) => {
	const { user } = await parent();
	if (params.name === user.username) redirect(307, '/');

	const organization = organizations.find((one) => one.slug === params.name);
	if (!organization) error(404, 'Not found');
	return { organization };
};
