import { error } from '@sveltejs/kit';
import { organizations, user } from '#lib/stub.js';
import type { LayoutLoad } from './$types';

// People and organizations share one set of names, so one address serves both: /@you is a
// person, /@acme an organization. Stub: the name is looked up in made-up data.
export const load: LayoutLoad = ({ params }) => {
	if (params.name === user.username) {
		return { account: { kind: 'user' as const, handle: user.username, name: user.name } };
	}

	const organization = organizations.find((one) => one.slug === params.name);
	if (organization) {
		return {
			account: { kind: 'organization' as const, handle: organization.slug, name: organization.name }
		};
	}

	error(404, 'Not found');
};
