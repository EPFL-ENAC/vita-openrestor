import type { DatasetId, TrackId } from 'src/constants/datasets';

// The leaderboard ranks published model versions by blind A/B listening (the preference
// rating). Objective metrics, computed on the Evaluation split, sit next to the ranking.

// One track of a dataset, or both tracks of Synthetic Simple together
export type TrackFilter = TrackId | 'ssi+ssb';

// public: what every visitor sees. workspace: the signed-in researcher's own versions,
// private ones included, next to public results.
export type LeaderboardScope = 'public' | 'workspace';

export type MetricGroup = 'similarity' | 'perceptual';

export interface LeaderboardMetric {
    key: string;
    // Column title. A technical name, the same in every language: "SI-SDR dB"
    label: string;
    group: MetricGroup;
    // Which way is better
    direction: 'higher' | 'lower';
    decimals: number;
    // Shown until the visitor chooses the columns
    defaultVisible: boolean;
}

export interface DegradationClass {
    id: string;
    name: string;
}

// What the filters of one dataset offer
export interface LeaderboardDatasetOptions {
    id: DatasetId;
    // In the order of the chips
    tracks: TrackFilter[];
    defaultTrack: TrackFilter;
    // Degradation classes of the dataset. Empty when its clips have no class label.
    degradations: DegradationClass[];
    // null when the dataset has no classes
    defaultDegradation: string | null;
    // false: no paired clean references, so the dataset is ranked by listening only
    hasMetrics: boolean;
}

export interface LeaderboardOptions {
    // Dataset release of the results
    release: string;
    metrics: LeaderboardMetric[];
    datasets: LeaderboardDatasetOptions[];
    // Public versions that the workspace board shows next to the researcher's own versions,
    // until the researcher chooses others
    workspaceDefaultPublic: string[];
}

export interface LeaderboardQuery {
    scope: LeaderboardScope;
    dataset: DatasetId;
    track: TrackFilter;
    // A class id, 'overall', or 'all' for a dataset without classes
    degradation: string;
    // Leave out a version when a newer version of the same model is on the board
    latestOnly: boolean;
}

// public: published by someone else. published and private: the researcher's own versions
// (only the workspace board tells them apart).
export type RowVisibility = 'public' | 'published' | 'private';

export interface LeaderboardRow {
    // Route parameter of the model card: harmonia-v2.0
    versionId: string;
    model: string;
    // "v2.0", or "baseline" for a reference method
    versionLabel: string;
    team: string;
    visibility: RowVisibility;
    // Position by preference rating. null: not rated yet (a private version).
    rank: number | null;
    // Preference rating from blind A/B choices. null: not rated yet.
    rating: number | null;
    // The rating on the 0..1 scale of the bar
    ratingShare: number;
    votes: number;
    // By metric key. Empty when the dataset has no objective metrics.
    metrics: Record<string, number>;
    // Keys of the metrics where this row has the best comparable value of its column
    best: string[];
}

// The Test clip that the play buttons of a board play
export interface PreviewClip {
    id: string;
    title: string;
    source: string;
    licence: string;
    // Audio of the degraded input. The restoration comes from restoredAudioUrl().
    inputUrl: string;
}

export interface LeaderboardBoard {
    query: LeaderboardQuery;
    rows: LeaderboardRow[];
    clip: PreviewClip;
}

export interface LeaderboardSort {
    // 'preference', 'votes' or a metric key
    key: string;
    descending: boolean;
}
