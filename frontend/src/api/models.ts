// Fake model card endpoint backed by src/mocks/models.json.
// Swapping it for a real HTTP call later only changes this file.
import mock from 'src/mocks/models.json';
import audio from 'src/mocks/audio.json';
import type { TrackId } from 'src/constants/datasets';
import {
    OVERALL_SCOPE,
    type KeyMetricId,
    type MetricDirection,
    type MetricGroupId,
    type ModelCard,
    type ModelResult,
    type ModelVisibility,
} from 'src/types/models';
import type { SessionUser } from 'src/types/session';
import { respond } from './respond';

type MockVersion = (typeof mock.versions)[number];

// The mock file holds the Noise results of each version
const STORED_SCOPE = 'noise';
// Largest share by which the results of another class differ from the stored ones
const SCOPE_SPREAD = 0.06;

// The mock tracks with degradation classes. The other tracks have overall results only.
const TRACKS_WITH_CLASSES: TrackId[] = ['ssi', 'ssb'];

// Stand-in for the results of the other classes: every value moves by a fixed share
// between -6% and +6% that depends on the class and the metric, so that the page shows a
// change of class. A real backend returns the stored results of each class.
function forScope(value: number, scopeId: string, metricId: string, decimals: number): number {
    if (scopeId === STORED_SCOPE) {
        return value;
    }
    const seed = [...`${scopeId}/${metricId}`].reduce(
        (sum, c) => (sum * 31 + c.charCodeAt(0)) % 9973,
        7,
    );
    const share = (seed / 9973) * 2 * SCOPE_SPREAD - SCOPE_SPREAD;
    return Number((value * (1 + share)).toFixed(decimals));
}

function resultFor(version: MockVersion, scopeId: string): ModelResult | null {
    const { values, keyRanks, rankedCount } = version;
    if (values === null || keyRanks === null || rankedCount === null) {
        return null;
    }
    const stored: Record<string, number> = values;
    const ranks: Record<string, number | null> = keyRanks;

    const metricGroups = mock.metricGroups.map((group) => ({
        id: group.id as MetricGroupId,
        metrics: group.metrics.map((metric) => {
            const value = stored[metric.id];
            if (value === undefined) {
                throw new Error(`Mock version "${version.id}" has no "${metric.id}"`);
            }
            return {
                ...metric,
                direction: metric.direction as MetricDirection,
                value: forScope(value, scopeId, metric.id, metric.decimals),
            };
        }),
    }));
    const reported = metricGroups.flatMap((group) => group.metrics);

    return {
        scopeId,
        rank: version.rank,
        rankedCount,
        preference: version.preference,
        votes: version.votes,
        keyMetrics: mock.keyMetrics.map((key) => ({
            ...key,
            id: key.id as KeyMetricId,
            // The preference rating comes from the votes, not from the metric report
            value:
                key.id === 'preference'
                    ? version.preference
                    : (reported.find((metric) => metric.id === key.id)?.value ?? null),
            rank: ranks[key.id] ?? null,
        })),
        metricGroups,
        metricCount: reported.length,
        clips: mock.clips.map((clip) => ({
            ...clip,
            // Every clip uses the same mock audio until the API serves real clips
            audio: { input: audio.degraded, restored: audio.restored },
        })),
    };
}

// GET /models/:versionId?scope=:scopeId: the model card of one model version, with its
// results for one degradation class ("overall" for every class together). Without a scope,
// the results are those of the first class of the track.
// Answers null (404) for an unknown version, and for a private version that the viewer does
// not own. `viewer` stands for the session that a real backend reads from the request.
// async, so every error below reaches the caller as a rejected promise, never a sync throw.
export async function fetchModelCard(
    versionId: string,
    scopeId: string | null,
    viewer: SessionUser | null,
): Promise<ModelCard | null> {
    const version = mock.versions.find((v) => v.id === versionId);
    if (!version) {
        return await respond(null);
    }
    const ownedByViewer = viewer !== null && version.ownerEmail === viewer.email;
    if (version.visibility === 'private' && !ownedByViewer) {
        return await respond(null);
    }

    const trackId = version.trackId as TrackId;
    const scopes = TRACKS_WITH_CLASSES.includes(trackId) ? mock.scopes : [];
    const scope = scopeId ?? scopes[0]?.id ?? OVERALL_SCOPE;
    if (scope !== OVERALL_SCOPE && !scopes.some((s) => s.id === scope)) {
        throw new Error(`Track "${trackId}" has no result class "${scope}"`);
    }

    const card: ModelCard = {
        versionId: version.id,
        model: version.model,
        version: version.version,
        team: version.team,
        visibility: version.visibility as ModelVisibility,
        ownedByViewer,
        trackId,
        datasetVersion: version.datasetVersion,
        updatedAt: version.updatedAt,
        links: version.links,
        scopes,
        coverage: version.coverage,
        testOutputs: version.testOutputs,
        demoAudio: version.demoAudio,
        listeningStudies: version.listeningStudies,
        result: resultFor(version, scope),
    };
    return await respond(card);
}
