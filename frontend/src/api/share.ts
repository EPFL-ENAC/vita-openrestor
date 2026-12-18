// Fake share-link endpoints backed by src/mocks/share.json.
// Swapping them for real HTTP calls later only changes this file.
import mock from 'src/mocks/share.json';
import type { ShareLink } from 'src/types/share';
import { respond } from './respond';

// POST /models/:versionId/share-links
// `anonymized` hides the name, version, team and provenance links in the shared view.
// The mock keeps one link for each model version, so the flag does not change the answer.
export function createShareLink(versionId: string, anonymized: boolean): Promise<ShareLink> {
    void anonymized;
    const known = mock.links.find((l) => l.versionId === versionId);
    // A card created in this session has no link in the mock: give it a new one
    const link = known ?? newLink(versionId);
    if (!known) {
        mock.links.push(link);
    }
    return respond(link);
}

function newLink(versionId: string): ShareLink {
    const hex = () =>
        Math.floor(Math.random() * 0x10000)
            .toString(16)
            .padStart(4, '0');
    const token = `${hex()}-${hex()}`;
    return { token, versionId, path: `/model?shared=${token}` };
}

// GET /share-links/:token: the link of a token, or null when the token is unknown or revoked
export function resolveShareLink(token: string): Promise<ShareLink | null> {
    return respond(mock.links.find((l) => l.token === token) ?? null);
}
