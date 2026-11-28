import { createHash } from 'node:crypto';
import { STUDIO_CLIENT_ID, STUDIO_CLIENT_SECRET, STUDIO_URL } from '$app/env/private';
import { auth } from './auth.js';

// The apps that may sign people in through Auth. There is one: the Studio next to it. It is
// not registered by hand. Auth and Studio are both started with the same id and secret, and
// Auth writes down what it was given each time it starts, so the two cannot drift apart.

/** The secret the way the sign-in server keeps it: hashed, never as it was given. */
function hashed(secret: string) {
	return createHash('sha256').update(secret).digest('base64url');
}

/** Makes sure Studio is registered exactly as the settings say. Run once at start. */
export async function ensureStudioApp() {
	const { adapter } = await auth.$context;

	const app = {
		name: 'Studio',
		clientSecret: hashed(STUDIO_CLIENT_SECRET),
		// Where Studio takes someone back in, and where it may ask to be sent after signing out.
		redirectUris: [`${STUDIO_URL}/api/auth/callback/auth`],
		postLogoutRedirectUris: [`${STUDIO_URL}/`],
		// Studio is Kodentuzo's own, so nobody is asked whether to let it in.
		skipConsent: true,
		// Signing out of Studio signs out here too.
		enableEndSession: true,
		disabled: false,
		tokenEndpointAuthMethod: 'client_secret_basic',
		applicationType: 'web',
		grantTypes: ['authorization_code'],
		responseTypes: ['code'],
		updatedAt: new Date()
	};

	const where = [{ field: 'clientId', value: STUDIO_CLIENT_ID }];
	const existing = await adapter.findOne({ model: 'oauthClient', where });
	if (existing) {
		await adapter.update({ model: 'oauthClient', where, update: app });
	} else {
		await adapter.create({
			model: 'oauthClient',
			data: { ...app, clientId: STUDIO_CLIENT_ID, createdAt: new Date() }
		});
	}
}
