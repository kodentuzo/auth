import { oauthProvider } from '@better-auth/oauth-provider';
import { betterAuth } from 'better-auth';
import { APIError } from 'better-auth/api';
import { jwt, username } from 'better-auth/plugins';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL, STUDIO_URL } from '$app/env/private';
import { pool } from './db.js';

// A username is a person's name in addresses, such as /@ada. Organizations are named the same
// way and the two share one set of names, so the rule is the one for a slug: lowercase letters,
// digits and hyphens, not starting or ending with a hyphen.
const USERNAME = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

export const auth = betterAuth({
	baseURL: BETTER_AUTH_URL,
	secret: BETTER_AUTH_SECRET,
	database: pool,
	emailAndPassword: {
		enabled: true
	},
	// A person can delete their own account, after giving their password once more.
	user: { deleteUser: { enabled: true } },
	// Everyone has a username: it is how a person is named in addresses. The plugin below
	// checks one that is given; this refuses an account without one.
	databaseHooks: {
		user: {
			create: {
				before: async (user) => {
					if (!(user as { username?: string }).username) {
						throw new APIError('BAD_REQUEST', { message: 'Choose a username.' });
					}
				}
			},
			// And nobody ends up without one later: a change may replace it, never remove it.
			update: {
				before: async (changes) => {
					if ('username' in changes && !(changes as { username?: string | null }).username) {
						throw new APIError('BAD_REQUEST', { message: 'Choose a username.' });
					}
				}
			}
		}
	},
	// The jwt plugin would hand out tokens of its own at /token. Apps get theirs from the
	// sign-in server below and nowhere else.
	disabledPaths: ['/token'],
	advanced: {
		// Ids are uuids, as everywhere else in Kodentuzo.
		database: { generateId: 'uuid' },
		// Cookies named for Auth alone. A browser keeps cookies by host and not by port, so on
		// one machine Auth and Studio would otherwise overwrite each other's session.
		cookiePrefix: 'kodentuzo-auth'
	},
	// sveltekitCookies must stay last: it sets cookies for calls made on the server.
	plugins: [
		username({
			minUsernameLength: 1,
			maxUsernameLength: 40,
			usernameValidator: (value) => USERNAME.test(value),
			// Capitals are lowered first and then the rule is checked, so "Ada" becomes "ada".
			// There is no second, differently written form of a username.
			validationOrder: { username: 'post-normalization' },
			displayUsername: false
		}),
		// Auth is also where other apps sign people in: Studio sends someone here, they sign in,
		// and Auth sends them back with proof of who they are. The plugin needs the jwt plugin
		// to sign that proof.
		jwt({ disableSettingJwtHeader: true }),
		oauthProvider({
			loginPage: '/sign-in',
			consentPage: '/consent',
			// Which apps may sign in is settled in ./apps.ts, from Auth's own settings. Nobody
			// adds, changes or even lists one from outside, signed in or not.
			clientPrivileges: () => false,
			// A return address over plain http is refused unless it is Studio's own, so that a
			// stack without https, such as one in development, still works.
			allowInsecureRedirectUri: (url) => url.origin === STUDIO_URL,
			// The username goes along with the name and email an app is told.
			customIdTokenClaims: ({ user }) => ({ preferred_username: user.username }),
			customUserInfoClaims: ({ user }) => ({ preferred_username: user.username })
		}),
		sveltekitCookies(getRequestEvent)
	]
});
