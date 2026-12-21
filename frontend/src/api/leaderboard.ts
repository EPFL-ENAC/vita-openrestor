// Fake leaderboard endpoints backed by src/mocks/leaderboard.json.
// The researcher's own versions follow the shared copy in ./workspace: a version published
// or unpublished in the Studio joins or leaves the public board.
// Swapping them for real HTTP calls later only changes this file.
//
// The mock file holds the results of one selection (Synthetic Simple Blind, Noise), as the
// design shows them. For every other selection this file derives stable stand-in values from
// them, so each filter answers with something. Ranking, the bar scale and the best value of
// each column are computed here because this file plays the backend: the interface only
// renders what it gets.
import mock from 'src/mocks/leaderboard.json';
import audio from 'src/mocks/audio.json';
import type { DatasetId } from 'src/constants/datasets';
import type {
    LeaderboardBoard,
    LeaderboardDatasetOptions,
    LeaderboardMetric,
    LeaderboardOptions,
    LeaderboardQuery,
    LeaderboardRow,
    PreviewClip,
    RowVisibility,
} from 'src/types/leaderboard';
import { respond } from './respond';
import { workspace, workspaceModel } from './workspace';

// The bar of a rating spans this range, with the starting rating (1000) in the middle
const RATING_BAR_MIN = 880;
const RATING_BAR_MAX = 1120;

type MockVersion = (typeof mock.versions)[number];
type MockResult = (typeof mock.base.results)[number];

// Every version on the board: the mock versions, with the researcher's own versions as the
// Studio has them now. A card created in the Studio has no votes and no metrics yet.
function boardVersions(): { version: MockVersion; base: MockResult }[] {
    const known = mock.versions.flatMap((version) => {
        const base = mock.base.results.find((r) => r.versionId === version.id);
        if (!base) {
            throw new Error(`No results for "${version.id}"`);
        }
        if (!version.mine) {
            return [{ version, base }];
        }
        const own = workspaceModel(version.id);
        // Deleted in the Studio
        if (!own) {
            return [];
        }
        return [{ version: { ...version, published: own.visibility === 'published' }, base }];
    });
    const created = workspace.models
        .filter((own) => !mock.versions.some((v) => v.id === own.id))
        .map((own) => ({
            version: {
                id: own.id,
                model: own.name,
                versionLabel: own.version,
                team: mock.versions.find((v) => v.mine)?.team ?? '',
                mine: true,
                published: own.visibility === 'published',
                supersededBy: null,
            },
            base: { versionId: own.id, rating: null, votes: 0, metrics: {} } as MockResult,
        }));
    return [...known, ...created];
}

const metrics = mock.metrics as LeaderboardMetric[];
const datasets = mock.datasets as LeaderboardDatasetOptions[];

// GET /leaderboard/options: what the filters and the column chooser offer
export function fetchLeaderboardOptions(): Promise<LeaderboardOptions> {
    return respond({
        release: mock.release,
        metrics,
        datasets,
        workspaceDefaultPublic: mock.workspaceDefaultPublic,
    });
}

// Stable number in -1..1 for a text: the same selection always gets the same stand-in values
function jitter(seed: string): number {
    let state = 7;
    for (const char of seed) {
        state = (state * 31 + char.charCodeAt(0)) % 4294967296;
    }
    state = (state * 1664525 + 1013904223) % 4294967296;
    return (state / 4294967296) * 2 - 1;
}

function roundTo(value: number, decimals: number): number {
    const factor = 10 ** decimals;
    return Math.round(value * factor) / factor;
}

function isBaseSelection(query: LeaderboardQuery): boolean {
    return (
        query.dataset === mock.base.dataset &&
        query.track === mock.base.track &&
        query.degradation === mock.base.degradation
    );
}

// The results of one version for a selection: the designed values, or stand-ins near them
function resultFor(result: MockResult, query: LeaderboardQuery, hasMetrics: boolean): MockResult {
    if (isBaseSelection(query)) {
        return result;
    }
    const seed = `${query.dataset}/${query.track}/${query.degradation}/${result.versionId}`;
    // A version without votes keeps the starting rating
    const rating =
        result.rating !== null && result.votes > 0
            ? result.rating + Math.round(jitter(seed) * 22)
            : result.rating;
    const values = result.metrics as Record<string, number>;
    return {
        versionId: result.versionId,
        rating,
        votes: Math.round(result.votes * (1 + jitter(`${seed}/votes`) * 0.25)),
        metrics: Object.fromEntries(
            metrics
                // A version without a metric report keeps none
                .filter((metric) => hasMetrics && values[metric.key] !== undefined)
                .map((metric) => [
                    metric.key,
                    roundTo(
                        (values[metric.key] ?? 0) * (1 + jitter(`${seed}/${metric.key}`) * 0.07),
                        metric.decimals,
                    ),
                ]),
        ) as MockResult['metrics'],
    };
}

function visibilityOf(version: MockVersion, query: LeaderboardQuery): RowVisibility {
    if (query.scope === 'public' || !version.mine) {
        return 'public';
    }
    return version.published ? 'published' : 'private';
}

// Keys of the metrics where `row` has the best value among the rated rows
function bestMetrics(row: LeaderboardRow, rated: LeaderboardRow[]): string[] {
    if (row.rating === null) {
        return [];
    }
    return metrics
        .filter((metric) => {
            const values = rated
                .map((r) => r.metrics[metric.key])
                .filter((v): v is number => v !== undefined);
            if (values.length === 0) {
                return false;
            }
            const best = metric.direction === 'higher' ? Math.max(...values) : Math.min(...values);
            return row.metrics[metric.key] === best;
        })
        .map((metric) => metric.key);
}

function clipFor(dataset: DatasetId): PreviewClip {
    const clips: Partial<Record<DatasetId, Omit<PreviewClip, 'inputUrl'>>> = mock.clips;
    const clip = clips[dataset] ?? mock.base.clip;
    // Every clip uses the same mock audio until the API serves real clips
    return { ...clip, inputUrl: audio.degraded };
}

// GET /leaderboard?dataset=&track=&degradation=&latest= (scope public), or
// GET /me/leaderboard with the same parameters (scope workspace): the versions with results
// for the selection, best preference rating first.
// async, so every error below reaches the caller as a rejected promise, never a sync throw.
export async function fetchLeaderboard(query: LeaderboardQuery): Promise<LeaderboardBoard> {
    const options = datasets.find((d) => d.id === query.dataset);
    if (!options) {
        throw new Error(`Unknown dataset "${query.dataset}"`);
    }
    if (!options.tracks.includes(query.track)) {
        throw new Error(`Dataset "${query.dataset}" has no track "${query.track}"`);
    }

    // The public board has published versions only. The workspace adds the private ones.
    const shown = boardVersions().filter(
        ({ version }) => version.published || query.scope === 'workspace',
    );
    const shownIds = new Set(shown.map(({ version }) => version.id));
    const latest = shown.filter(
        ({ version }) =>
            !query.latestOnly ||
            version.supersededBy === null ||
            !shownIds.has(version.supersededBy),
    );

    const unranked = latest.map(({ version, base }): LeaderboardRow => {
        const result = resultFor(base, query, options.hasMetrics);
        const share =
            result.rating === null
                ? 0
                : (result.rating - RATING_BAR_MIN) / (RATING_BAR_MAX - RATING_BAR_MIN);
        return {
            versionId: version.id,
            model: version.model,
            versionLabel: version.versionLabel,
            team: version.team,
            visibility: visibilityOf(version, query),
            rank: null,
            rating: result.rating,
            ratingShare: Math.min(1, Math.max(0, share)),
            votes: result.votes,
            metrics: result.metrics,
            best: [],
        };
    });

    // Best rating first; versions without a rating go last and get no rank
    const sorted = [...unranked].sort((a, b) => (b.rating ?? -Infinity) - (a.rating ?? -Infinity));
    const rated = sorted.filter((row) => row.rating !== null);
    const rows = sorted.map((row, index) => ({
        ...row,
        rank: row.rating === null ? null : index + 1,
        best: bestMetrics(row, rated),
    }));

    return await respond({ query, rows, clip: clipFor(query.dataset) });
}

// GET /leaderboard/:dataset/models/:versionId/restored/:clipId: a version's restoration of
// the board's Test clip
export function restoredAudioUrl(dataset: DatasetId, versionId: string, clipId: string): string {
    void dataset;
    void versionId;
    void clipId;
    return audio.restored;
}
