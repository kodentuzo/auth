import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// Only an organization has this page.
export const load: PageLoad = async ({ parent }) => {
	const { account } = await parent();
	if (account.kind !== 'organization') error(404, 'Not found');
};
