// Fake account endpoints backed by src/mocks/account.json.
// The listening profile comes from the mock file. Shared links, API keys and published models
// come from the shared copy in ./workspace, which the Studio also changes. Swapping the calls
// for real HTTP calls later only changes this file.
import mock from 'src/mocks/account.json';
import type { AccountData, ApiKey, ListeningProfile } from 'src/types/account';
import { respond } from './respond';
import {
    addApiKey,
    findStudy,
    linkToken,
    removeApiKey,
    stopStudy,
    unpublish,
    workspace,
} from './workspace';

// GET /me/account: listening profile, shared links, API keys and published models
export function fetchAccount(): Promise<AccountData> {
    return respond({
        listening: mock.listening as ListeningProfile,
        sharedLinks: workspace.sharedLinks,
        apiKeys: workspace.apiKeys.map(({ id, name, createdAt }) => ({ id, name, createdAt })),
        publishedModels: workspace.models
            .filter((m) => m.visibility === 'published')
            .map((m) => ({ versionId: m.id, label: `${m.name} ${m.version}` })),
    });
}

// DELETE /me/shared-links/:id: a model link stops opening the card, a study link closes the
// study
export async function revokeSharedLink(id: string): Promise<null> {
    const link = workspace.sharedLinks.find((l) => l.id === id);
    if (!link) {
        throw new Error(`Unknown shared link "${id}"`);
    }
    if (link.kind === 'study') {
        stopStudy(findStudy(linkToken(link)));
    } else {
        workspace.revokedTokens.add(linkToken(link));
    }
    workspace.sharedLinks = workspace.sharedLinks.filter((l) => l.id !== id);
    return await respond(null);
}

// POST /me/api-keys: a new key that can create cards and upload results
export function createApiKey(): Promise<ApiKey> {
    const { id, name, createdAt } = addApiKey();
    return respond({ id, name, createdAt });
}

// DELETE /me/api-keys/:id
// async, so an unknown key reaches the caller as a rejected promise.
export async function revokeApiKey(id: string): Promise<null> {
    removeApiKey(id);
    return await respond(null);
}

// POST /models/:versionId/unpublish: the version leaves the leaderboard and is private again
// async, so an unknown version reaches the caller as a rejected promise.
export async function unpublishModel(versionId: string): Promise<null> {
    unpublish(versionId);
    return await respond(null);
}
