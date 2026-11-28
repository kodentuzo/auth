import { dev } from '$app/env';
import { POSTGRES_URL } from '$app/env/private';
import pg from 'pg';

// One pool of connections for all of Auth. The database holds accounts and nothing else, and
// only Auth reads it: every other app asks Auth.
export const pool = new pg.Pool({ connectionString: POSTGRES_URL });

/**
 * Checks that the database can be reached. Run once at start, so a wrong setting stops Auth
 * there instead of failing later on the first sign-in.
 *
 * The database is not created: that is for whoever sets up the server. The one exception is
 * development, where the Postgres server starts out with only its default database.
 */
export async function ensureDatabase() {
	try {
		await pool.query('select 1');
		return;
	} catch (thrown) {
		// 3D000: the server answered, and has no database of that name.
		if ((thrown as { code?: string }).code !== '3D000') throw thrown;
	}

	const url = new URL(POSTGRES_URL);
	const name = decodeURIComponent(url.pathname.slice(1));
	if (!dev || !/^[a-z0-9_]+$/.test(name)) {
		throw new Error(`The database "${name}" does not exist. Create it, then start again.`);
	}

	url.pathname = '/postgres';
	const server = new pg.Client({ connectionString: url.href });
	await server.connect();
	try {
		await server.query(`create database "${name}"`);
	} finally {
		await server.end();
	}
}
