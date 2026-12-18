import type { TrackId } from 'src/constants/datasets';

// A model card shows one version of a model on one track: who made it, how it ranks, its
// metrics and the Test clips it restored. The owner sees a private card; everybody sees a
// published one.
export type ModelVisibility = 'published' | 'private';

export type MetricDirection = 'higher' | 'lower';

// Groups of the metric report, in display order
export type MetricGroupId = 'audio_similarity' | 'perceptual_quality' | 'signal_diagnostics';

// The six metrics that the card shows first
export type KeyMetricId =
    | 'preference'
    | 'si_sdr_db'
    | 'log_mel'
    | 'zimtohrli'
    | 'visqol'
    | 'audiobox_pq';

// Which results the card shows: every degradation class together, or one class
export const OVERALL_SCOPE = 'overall';

export interface ResultScope {
    id: string;
    name: string;
}

export interface ModelLinks {
    code: string | null;
    weights: string | null;
    paper: string | null;
}

export interface ModelMetric {
    id: string;
    name: string;
    direction: MetricDirection;
    // Number of decimals the report gives for this metric
    decimals: number;
    // null: the report has no value for this metric
    value: number | null;
}

export interface ModelMetricGroup {
    id: MetricGroupId;
    metrics: ModelMetric[];
}

export interface ModelKeyMetric {
    id: KeyMetricId;
    name: string;
    unit: string | null;
    decimals: number;
    // null: no value yet (a version without public votes has no preference rating)
    value: number | null;
    // Place among the published versions of the track. null for a private version.
    rank: number | null;
}

// One listening pair: a Test clip as the model received it (input) and as it restored it
export interface ModelClip {
    id: string;
    title: string;
    source: string;
    licence: string;
    sourceUrl: string;
    licenceUrl: string;
    durationSeconds: number;
    audio: { input: string; restored: string };
}

// The results of one model version for one scope
export interface ModelResult {
    scopeId: string;
    // Place by preference among the published versions. null: not on the public leaderboard.
    rank: number | null;
    rankedCount: number;
    // Rating from blind A/B votes. null: not rated yet.
    preference: number | null;
    votes: number;
    keyMetrics: ModelKeyMetric[];
    metricGroups: ModelMetricGroup[];
    metricCount: number;
    clips: ModelClip[];
}

export interface ModelCard {
    versionId: string;
    model: string;
    // "v2.0", or "baseline" for a reference model
    version: string;
    team: string;
    visibility: ModelVisibility;
    // The signed-in account owns this version
    ownedByViewer: boolean;
    trackId: TrackId;
    datasetVersion: string;
    // ISO date
    updatedAt: string;
    links: ModelLinks;
    // Degradation classes of the track, in display order. Empty for a track without classes.
    scopes: ResultScope[];
    // Classes with complete results. null until results arrive.
    coverage: { complete: number; total: number } | null;
    // Restored Test clips received, per class on a track with classes
    testOutputs: { received: number; expected: number };
    // What produced the audio of the preview. null until results arrive.
    demoAudio: string | null;
    listeningStudies: { active: number; votes: number };
    // null: the owner uploaded no results yet
    result: ModelResult | null;
}
