// The server's memory for the preview: the signed-in researcher's model versions, listening
// studies, API keys and shared links. The Studio, account, model card, leaderboard, share and
// Arena mocks read and change this one copy, so a change on one page shows on every page.
// It lives in memory only: a page reload starts again from the mock files.
import accountMock from 'src/mocks/account.json';
import audio from 'src/mocks/audio.json';
import sessionMock from 'src/mocks/session.json';
import studioMock from 'src/mocks/studio.json';
import type { SharedLink } from 'src/types/account';
import type { ApiKey, ListeningStudy, StudioModel } from 'src/types/studio';

// The mock files write "today" for a date that the design shows as today
const TODAY = 'today';

// The current day in local time, as an ISO date: 2026-12-21
export function todayIso(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

function resolveDate(value: string): string {
    return value === TODAY ? todayIso() : value;
}

export const previewAudio = { input: audio.degraded, restored: audio.restored };

// The researcher whose workspace this is: the user of the mock session
export const workspaceOwner = {
    email: sessionMock.user.email,
    team: `${sessionMock.user.name}, ${sessionMock.user.affiliation}`,
};

export const workspace = {
    models: studioMock.models.map(
        (model): StudioModel => ({
            ...model,
            trackId: model.trackId as StudioModel['trackId'],
            updatedAt: resolveDate(model.updatedAt),
            visibility: model.visibility as StudioModel['visibility'],
            coverage: model.coverage as StudioModel['coverage'],
            preview: model.preview && { ...model.preview, audio: previewAudio },
        }),
    ),
    studies: studioMock.studies.map(
        (study): ListeningStudy => ({
            ...study,
            status: study.status as ListeningStudy['status'],
            createdAt: resolveDate(study.createdAt),
        }),
    ),
    apiKeys: studioMock.apiKeys.map(
        (key): ApiKey => ({
            ...key,
            createdAt: resolveDate(key.createdAt),
            lastUsedAt: key.lastUsedAt && resolveDate(key.lastUsedAt),
        }),
    ),
    // Number of the last key, for the name of the next one
    lastKeyNumber: studioMock.apiKeys.length,
    // The links the researcher shared, newest first
    sharedLinks: accountMock.sharedLinks.map((link) => ({ ...link }) as SharedLink),
    // Tokens of the model links that no longer open the model card
    revokedTokens: new Set<string>(),
};

// The researcher's model version, or undefined for a version of someone else (or a deleted one)
export function workspaceModel(id: string): StudioModel | undefined {
    return workspace.models.find((m) => m.id === id);
}

export function findModel(id: string): StudioModel {
    const model = workspaceModel(id);
    if (!model) {
        throw new Error(`Unknown model version "${id}"`);
    }
    return model;
}

export function workspaceStudy(id: string): ListeningStudy | undefined {
    return workspace.studies.find((s) => s.id === id);
}

export function findStudy(id: string): ListeningStudy {
    const study = workspaceStudy(id);
    if (!study) {
        throw new Error(`Unknown listening study "${id}"`);
    }
    return study;
}

// The token of a model link, or the id of a study link
export function linkToken(link: SharedLink): string {
    const params = new URL(link.url, 'https://preview.invalid').searchParams;
    const token = params.get(link.kind === 'study' ? 'study' : 'shared');
    if (!token) {
        throw new Error(`Shared link "${link.id}" has no token`);
    }
    return token;
}

export function addSharedLink(link: SharedLink) {
    workspace.sharedLinks = [link, ...workspace.sharedLinks.filter((l) => l.id !== link.id)];
}

// A study that stops (closed or removed) no longer counts as active on its model card, and
// its link leaves the account page. The card can be gone already: a study outlives a deleted
// card as a closed study.
export function stopStudy(study: ListeningStudy) {
    const model = workspaceModel(study.model.id);
    if (study.status === 'active' && model) {
        model.activeStudies -= 1;
    }
    study.status = 'closed';
    workspace.sharedLinks = workspace.sharedLinks.filter(
        (l) => l.kind !== 'study' || linkToken(l) !== study.id,
    );
}

// The version leaves the leaderboard, its votes stay
export function unpublish(id: string) {
    const model = findModel(id);
    model.visibility = 'private';
    model.rank = null;
}

export function addApiKey(): ApiKey {
    workspace.lastKeyNumber += 1;
    const key: ApiKey = {
        id: `key-${workspace.lastKeyNumber}`,
        name: `preview-key-${workspace.lastKeyNumber}`,
        createdAt: todayIso(),
        lastUsedAt: null,
    };
    workspace.apiKeys = [key, ...workspace.apiKeys];
    return key;
}

export function removeApiKey(id: string) {
    if (!workspace.apiKeys.some((k) => k.id === id)) {
        throw new Error(`Unknown API key "${id}"`);
    }
    workspace.apiKeys = workspace.apiKeys.filter((k) => k.id !== id);
}
