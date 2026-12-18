// Fake Studio endpoints backed by src/mocks/studio.json.
// The preview has no server, so this module also keeps what a server would keep: a copy of
// the mock file that the calls below change. The copy lives in memory only, so a page reload
// starts again from the mock file. Each call answers with the whole Studio, as one request
// then serves a whole page. Swapping the calls for real HTTP calls later only changes this file.
import audio from 'src/mocks/audio.json';
import mock from 'src/mocks/studio.json';
import type {
    ApiKey,
    DraftFile,
    ListeningStudy,
    ModelCardDraft,
    NewListeningStudy,
    NewModelCard,
    PublishLinks,
    Studio,
    StudioModel,
    StudioSummary,
} from 'src/types/studio';
import { respond } from './respond';

// The mock file writes "today" for a date that the design shows as today
const TODAY = 'today';

// Ratings count up to this many choices before a study has a score
const CHOICES_FOR_SCORE = 3;

function todayIso(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

function resolveDate(value: string): string {
    return value === TODAY ? todayIso() : value;
}

const previewAudio = { input: audio.degraded, restored: audio.restored };

const state = {
    models: mock.models.map(
        (model): StudioModel => ({
            ...model,
            trackId: model.trackId as StudioModel['trackId'],
            updatedAt: resolveDate(model.updatedAt),
            visibility: model.visibility as StudioModel['visibility'],
            coverage: model.coverage as StudioModel['coverage'],
            preview: model.preview && { ...model.preview, audio: previewAudio },
        }),
    ),
    studies: mock.studies.map(
        (study): ListeningStudy => ({
            ...study,
            status: study.status as ListeningStudy['status'],
            createdAt: resolveDate(study.createdAt),
        }),
    ),
    apiKeys: mock.apiKeys.map(
        (key): ApiKey => ({
            ...key,
            createdAt: resolveDate(key.createdAt),
            lastUsedAt: key.lastUsedAt && resolveDate(key.lastUsedAt),
        }),
    ),
    // Number of the last key, for the name of the next one
    lastKeyNumber: mock.apiKeys.length,
};

const cardDraft: ModelCardDraft = {
    ...mock.cardDraft,
    trackId: mock.cardDraft.trackId as ModelCardDraft['trackId'],
    files: mock.cardDraft.files as DraftFile[],
    checks: mock.cardDraft.checks as ModelCardDraft['checks'],
};

function summarize(models: StudioModel[]): StudioSummary {
    const published = models.filter((m) => m.visibility === 'published');
    const best = published
        .filter((m) => m.rating !== null && m.rank !== null)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))[0];
    return {
        versions: models.length,
        published: published.length,
        private: models.length - published.length,
        completeResults: models.filter((m) => m.audioUploaded && m.metricsIn).length,
        publicVotes: models.reduce((sum, m) => sum + m.publicVotes, 0),
        studyVotes: models.reduce((sum, m) => sum + m.studyVotes, 0),
        best:
            best && best.rating !== null && best.rank !== null
                ? {
                      rating: best.rating,
                      label: `${best.name} ${best.version}`,
                      rank: best.rank.position,
                  }
                : null,
    };
}

function answer(): Promise<Studio> {
    return respond({
        today: todayIso(),
        summary: summarize(state.models),
        models: state.models,
        studies: state.studies,
        apiKeys: state.apiKeys,
        opponents: mock.opponents,
        cardDraft,
    });
}

function findModel(id: string): StudioModel {
    const model = state.models.find((m) => m.id === id);
    if (!model) {
        throw new Error(`Unknown model version "${id}"`);
    }
    return model;
}

function findStudy(id: string): ListeningStudy {
    const study = state.studies.find((s) => s.id === id);
    if (!study) {
        throw new Error(`Unknown listening study "${id}"`);
    }
    return study;
}

// A study that stops (closed or removed) no longer counts as active on its model card.
// The card can be gone already: a study outlives a deleted card as a closed study.
function releaseStudy(study: ListeningStudy) {
    const model = state.models.find((m) => m.id === study.model.id);
    if (study.status === 'active' && model) {
        model.activeStudies -= 1;
    }
}

// Eight hexadecimal digits in two groups, like the ids of the design (7c41-e2)
function newStudyId(): string {
    const digits = Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, '0');
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

// GET /me/studio
export function fetchStudio(): Promise<Studio> {
    return answer();
}

// POST /me/studio/models: creates a private card from the two uploaded files.
// When the version already has a card, the upload replaces the results of that card.
export async function createModel(input: NewModelCard): Promise<Studio> {
    const name = input.name.trim();
    if (!name) {
        throw new Error('A model card needs a model name');
    }
    const id = `${name}-${input.version}`.toLowerCase().replace(/\s+/g, '-');
    const current = state.models.find((m) => m.id === id);
    const model: StudioModel = {
        id,
        name,
        version: input.version,
        trackId: cardDraft.trackId,
        visibility: 'private',
        shared: false,
        // The export of the draft holds one degradation class of the 19
        coverage: { unit: 'classes', done: 1, total: 19 },
        rating: null,
        publicVotes: 0,
        rank: null,
        studyVotes: 0,
        activeStudies: 0,
        ...current,
        updatedAt: todayIso(),
        audioUploaded: true,
        metricsIn: true,
        preview: current?.preview ?? {
            title: 'Test clip 188f4c',
            credit: 'Free Music Archive • CC BY',
            audio: previewAudio,
        },
    };
    // The card that changed last comes first
    state.models = [model, ...state.models.filter((m) => m.id !== id)];
    return await answer();
}

// POST /me/studio/models/:id/publish
export async function publishModel(id: string, links: PublishLinks): Promise<Studio> {
    const model = findModel(id);
    if (!model.audioUploaded || !model.metricsIn) {
        throw new Error(`"${id}" has no complete results to publish`);
    }
    if (!/^https:\/\/\S+$/.test(links.code.trim())) {
        throw new Error('Publishing needs a link to public code');
    }
    model.visibility = 'published';
    // Published results are open to everyone
    model.shared = true;
    model.updatedAt = todayIso();
    return await answer();
}

// POST /me/studio/models/:id/unpublish: the version leaves the leaderboard, its votes stay
export async function unpublishModel(id: string): Promise<Studio> {
    const model = findModel(id);
    model.visibility = 'private';
    model.rank = null;
    return await answer();
}

// DELETE /me/studio/models/:id: also closes the studies of the version, as their links stop
export async function deleteModel(id: string): Promise<Studio> {
    findModel(id);
    state.models = state.models.filter((m) => m.id !== id);
    for (const study of state.studies) {
        if (study.model.id === id) {
            study.status = 'closed';
        }
    }
    return await answer();
}

// POST /me/studio/studies: answers with the new study id next to the Studio
export async function createStudy(
    input: NewListeningStudy,
): Promise<{ studio: Studio; studyId: string }> {
    const name = input.name.trim();
    if (!name) {
        throw new Error('A listening study needs a name');
    }
    const model = findModel(input.modelId);
    const opponent = mock.opponents.find((o) => o.id === input.opponentId);
    if (!opponent) {
        throw new Error(`Unknown model version "${input.opponentId}"`);
    }
    const study: ListeningStudy = {
        id: newStudyId(),
        name,
        status: 'active',
        createdAt: todayIso(),
        options: input.options,
        model: { id: model.id, label: `${model.name} ${model.version}` },
        opponent,
        votes: 0,
        listeners: 0,
        score: null,
        choices: { done: 0, needed: CHOICES_FOR_SCORE },
    };
    state.studies = [study, ...state.studies];
    model.shared = true;
    model.activeStudies += 1;
    return { studio: await answer(), studyId: study.id };
}

// POST /me/studio/studies/:id/close: the link stops accepting votes
export async function closeStudy(id: string): Promise<Studio> {
    const study = findStudy(id);
    releaseStudy(study);
    study.status = 'closed';
    return await answer();
}

// DELETE /me/studio/studies/:id
export async function removeStudy(id: string): Promise<Studio> {
    releaseStudy(findStudy(id));
    state.studies = state.studies.filter((s) => s.id !== id);
    return await answer();
}

// POST /me/api-keys
export function generateApiKey(): Promise<Studio> {
    state.lastKeyNumber += 1;
    const key: ApiKey = {
        id: `key-${state.lastKeyNumber}`,
        name: `preview-key-${state.lastKeyNumber}`,
        createdAt: todayIso(),
        lastUsedAt: null,
    };
    state.apiKeys = [key, ...state.apiKeys];
    return answer();
}

// DELETE /me/api-keys/:id
export async function revokeApiKey(id: string): Promise<Studio> {
    if (!state.apiKeys.some((k) => k.id === id)) {
        throw new Error(`Unknown API key "${id}"`);
    }
    state.apiKeys = state.apiKeys.filter((k) => k.id !== id);
    return await answer();
}
