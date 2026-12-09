// A track is one benchmark dataset (SyntheticSimple, synthetic_blind, real_blind).
// Every model is scored on every ranked track, so the same ids drive the datasets page
// and the leaderboard tabs. A track that is not ranked (the smoke test data) is on the
// datasets page only.
export interface DatasetTrack {
    id: string;
    name: string;
    ranked: boolean;
    description: string;
    // How degraded versions relate to an original clip, e.g. "21, ordered" or "1, random"
    versionsPerClip: string;
    degradations: string[];
    // Bucket prefix of every file of the track (all splits, original and degraded).
    // null until the track is published.
    downloadPrefix: string | null;
    splits: DatasetSplit[];
}

// Both splits are public. Submitted models run on the test split, which gives the scores.
export type SplitId = 'train' | 'test';

// What a download button fetches: the original or the degraded half of a split
export type SplitPart = 'original' | 'degraded';

export interface DatasetSplit {
    id: SplitId;
    clipCount: number;
    // null when the split cannot be downloaded
    sizeBytes: number | null;
    // A hidden split is listed but cannot be downloaded
    hidden: boolean;
    parts: SplitPart[];
    // Bucket prefixes of the split and of each part. null until the split is published.
    download: SplitDownloadPrefixes | null;
    // A few clips anyone can play on the page
    samples: DatasetSample[];
}

export interface SplitDownloadPrefixes {
    prefix: string;
    parts: Record<SplitPart, string>;
}

export interface DatasetSample {
    id: string;
    degradation: string;
    severity: string;
    durationSeconds: number;
    audio: { original: string; degraded: string };
}

export interface DatasetInfo {
    version: string;
    clipSeconds: number;
    audioFormat: string;
    metadataStandards: string[];
    // Not chosen yet (Creative Commons or MIT)
    licence: string;
    storage: DatasetStorage;
}

// Public S3 bucket that holds the dataset files. Users download them with a sync command,
// which resumes after a dropped connection and so holds up for terabyte splits.
export interface DatasetStorage {
    endpoint: string;
    bucket: string;
}

export interface DatasetCatalog {
    dataset: DatasetInfo;
    tracks: DatasetTrack[];
}
