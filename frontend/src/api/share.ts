// Fake share-link endpoints backed by src/mocks/share.json.
// A link revoked on the account page stops working here (see ./workspace).
// Swapping them for real HTTP calls later only changes this file.
import mock from 'src/mocks/share.json';
import type { ShareLink } from 'src/types/share';
import { respond } from './respond';
import { addSharedLink, workspace, workspaceModel } from './workspace';

function isLive(link: ShareLink): boolean {
    return !workspace.revokedTokens.has(link.token);
}

// POST /models/:versionId/share-links
// `anonymized` hides the name, version, team and provenance links in the shared view.
// The mock keeps one live link for each model version, so the flag does not change the
// answer. A new link shows on the account page, where its owner can revoke it.
export function createShareLink(versionId: string, anonymized: boolean): Promise<ShareLink> {
    const known = mock.links.find((l) => l.versionId === versionId && isLive(l));
    if (known) {
        return respond(known);
    }
    // A card created in this session, or one whose link was revoked: give it a new link
    const link = newLink(versionId);
    mock.links.push(link);
    const model = workspaceModel(versionId);
    addSharedLink({
        id: `link-${link.token}`,
        kind: anonymized ? 'anonymized' : 'named',
        name: model ? `${model.name} ${model.version}` : versionId,
        url: link.path,
    });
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
    return respond(mock.links.find((l) => l.token === token && isLive(l)) ?? null);
}
