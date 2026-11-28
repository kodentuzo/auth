import { defineEnvVars } from '@sveltejs/kit/env';

// The settings Auth is started with. Each one is read when the app starts and never sent to the
// browser. See .env.example for development values.
export const variables = defineEnvVars({
	POSTGRES_URL: {
		description:
			'The Postgres database Auth keeps accounts in. A database of its own: no other app reads it.'
	},
	BETTER_AUTH_SECRET: {
		description: 'Signs sessions. At least 32 characters.',
		schema: (value) => {
			if (!value || value.length < 32) {
				throw new Error('BETTER_AUTH_SECRET must be at least 32 characters');
			}
			return value;
		}
	},
	BETTER_AUTH_URL: {
		description: 'The address Auth is reached at, such as http://localhost:5174.'
	},
	STUDIO_URL: {
		description:
			'The address of the Studio that signs in through Auth, such as http://localhost:5173.',
		schema: (value) => {
			if (!value) throw new Error('STUDIO_URL is not set');
			return new URL(value).origin;
		}
	},
	STUDIO_CLIENT_ID: {
		description: 'The name Studio gives when it asks Auth to sign someone in. The same in both.'
	},
	STUDIO_CLIENT_SECRET: {
		description:
			'The secret Studio proves itself to Auth with. The same in both. At least 32 characters.',
		schema: (value) => {
			if (!value || value.length < 32) {
				throw new Error('STUDIO_CLIENT_SECRET must be at least 32 characters');
			}
			return value;
		}
	}
});
