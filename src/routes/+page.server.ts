import { redirect } from '@sveltejs/kit';
import { user } from '#lib/stub.js';

// The front page is the person's own account. Stub: that is the made-up person for now.
export function load() {
	redirect(307, `/@${user.username}`);
}
