import { oauthProviderClient } from '@better-auth/oauth-provider/client';
import { usernameClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/svelte';

// oauthProviderClient carries an app's sign-in request along: when someone was sent here by
// Studio, signing in or up sends them back to it.
export const authClient = createAuthClient({ plugins: [usernameClient(), oauthProviderClient()] });
