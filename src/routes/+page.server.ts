import { redirect } from '@sveltejs/kit';

// Stub: nobody can be signed in yet, so the front page always leads to signing in.
export function load() {
	redirect(307, '/sign-in');
}
