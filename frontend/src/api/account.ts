// Fake account endpoints backed by src/mocks/account.json.
// The preview keeps nothing: each call answers from the mock file, and the account store
// holds the changes until the page reloads. Swapping them for real HTTP calls later only
// changes this file.
import mock from 'src/mocks/account.json';
import type { AccountData, ApiKey } from 'src/types/account';
import { respond } from './respond';

// The mock file writes "today" for a date that must always be the current day
function resolveDate(value: string): string {
    return value === 'today' ? new Date().toISOString() : value;
}

// Number of the next generated key (preview-key-2, preview-key-3, ...)
let nextKeyNumber = mock.apiKeys.length + 1;

// GET /me/account: listening profile, shared links, API keys and published models
export function fetchAccount(): Promise<AccountData> {
    const data = mock as AccountData;
    return respond({
        ...data,
        apiKeys: data.apiKeys.map((key) => ({ ...key, createdAt: resolveDate(key.createdAt) })),
    });
}

// DELETE /me/shared-links/:id
export function revokeSharedLink(id: string): Promise<null> {
    void id;
    return respond(null);
}

// POST /me/api-keys: a new key that can create cards and upload results
export function createApiKey(): Promise<ApiKey> {
    const name = `preview-key-${nextKeyNumber}`;
    nextKeyNumber += 1;
    return respond({ id: name, name, createdAt: new Date().toISOString() });
}

// DELETE /me/api-keys/:id
export function revokeApiKey(id: string): Promise<null> {
    void id;
    return respond(null);
}

// POST /models/:versionId/unpublish: the version leaves the leaderboard and is private again
export function unpublishModel(versionId: string): Promise<null> {
    void versionId;
    return respond(null);
}
