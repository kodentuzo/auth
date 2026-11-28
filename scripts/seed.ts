// Adds an account to sign in with in development: `pnpm db:seed`.
//
// Running it again changes nothing. Never run it against a real installation: the account's
// password is written right here.
//
// It runs outside Auth, so it reads the database address from the environment itself. Start
// Auth once first: that is what creates the database and its tables.

import { betterAuth } from 'better-auth';
import { username } from 'better-auth/plugins';
import pg from 'pg';

const url = process.env.POSTGRES_URL;
if (!url) {
	console.error('POSTGRES_URL is not set. Copy .env.example to .env first.');
	process.exit(1);
}

const pool = new pg.Pool({ connectionString: url });

// The same account Studio's seed makes the owner of its organization.
const ACCOUNT = {
	name: 'Admin',
	username: 'admin',
	email: 'admin@example.com',
	password: '1234567890'
};

// Made through the sign-in library itself, set up as in src/lib/server/auth.ts, so the
// password is stored the way Auth expects.
const auth = betterAuth({
	baseURL: process.env.BETTER_AUTH_URL,
	secret: process.env.BETTER_AUTH_SECRET,
	database: pool,
	emailAndPassword: { enabled: true },
	advanced: { database: { generateId: 'uuid' } },
	plugins: [username({ minUsernameLength: 1, maxUsernameLength: 40, displayUsername: false })]
});

const known = await pool.query('select 1 from "user" where email = $1', [ACCOUNT.email]);
if (known.rowCount === 0) {
	await auth.api.signUpEmail({ body: ACCOUNT });
}

await pool.end();
console.log(`Seeded the account ${ACCOUNT.email}.`);
