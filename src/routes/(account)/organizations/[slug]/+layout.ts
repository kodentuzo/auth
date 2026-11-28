import { error } from '@sveltejs/kit';
import { organizations } from '#lib/stub.js';
import type { LayoutLoad } from './$types';

// Stub: the organization comes from made-up data. An unknown one is not found.
export const load: LayoutLoad = ({ params }) => {
	const organization = organizations.find((one) => one.slug === params.slug);
	if (!organization) error(404, 'Not found');
	return { organization };
};
