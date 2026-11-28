import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { getMigrations } from 'better-auth/db/migration';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { ensureStudioApp } from '#lib/server/apps.js';
import { auth } from '#lib/server/auth.js';
import { ensureDatabase } from '#lib/server/db.js';

// Runs once when the server starts: checks the database and creates or updates the tables.
export const init: ServerInit = async () => {
	await ensureDatabase();

	// The tables, which Better Auth looks after itself.
	const { runMigrations } = await getMigrations(auth.options);
	await runMigrations();

	// The Studio that signs in through Auth, as the settings describe it.
	await ensureStudioApp();
};

// Every request passes through here before any page or endpoint runs. It only finds out who is
// signed in; which pages need that is decided by the pages themselves, in their layouts.
export const handle: Handle = async ({ event, resolve }) => {
	const session = building
		? null
		: await auth.api.getSession({ headers: event.request.headers });

	event.locals.user = session?.user ?? null;
	event.locals.session = session?.session ?? null;

	return svelteKitHandler({ event, resolve, auth, building });
};
