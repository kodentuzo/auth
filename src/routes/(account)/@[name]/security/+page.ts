import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// Only a person has this page.
export const load: PageLoad = async ({ parent }) => {
	const { account } = await parent();
	if (account.kind !== 'user') error(404, 'Not found');
};
