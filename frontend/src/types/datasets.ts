import type { DatasetId, TrackId } from 'src/constants/datasets';

// The four parts of a dataset. Train and Validation are for building a model. Test is the
// set that a submission restores for listening. Evaluation is a separate set for local metrics.
export const SPLIT_IDS = ['train', 'validation', 'test', 'evaluation'] as const;
export type SplitId = (typeof SPLIT_IDS)[number];

// Where the audio of a dataset comes from
export type AudioSourceId = 'fma' | 'internet-archive';

// What the hours of a dataset count: clean music excerpts, or real live recordings
export type RecordingKind = 'clean-music' | 'real-recordings';

// Whether each degraded clip has its clean version (needed for metrics)
export type ReferenceKind = 'paired' | 'listening-only';

// The kinds of audio a dataset holds
export type ContentId = 'clean' | 'degraded' | 'natural';

export interface DatasetSplit {
    id: SplitId;
    // null when the size of the split is not published
    clipCount: number | null;
}

// One clip that anyone can play on the page, in its clean and its degraded version
export interface DatasetSample {
    id: string;
    title: string;
    artist: string;
    licence: string;
    sourceUrl: string;
    licenceUrl: string;
    split: SplitId;
    // Degradation class of the degraded version. null when it combines several.
    degradation: string | null;
    durationSeconds: number;
    audio: { clean: string; degraded: string };
}

// A recording to hear on the site of its archive
export interface ExternalRecording {
    artist: string;
    title: string;
    url: string;
}

export interface Dataset {
    id: DatasetId;
    // Position in the benchmark, shown as "Dataset 01"
    number: number;
    version: string;
    tracks: TrackId[];
    source: AudioSourceId;
    recordings: RecordingKind;
    hours: number;
    clipSeconds: number;
    // Size of the full download. null when the clips are rebuilt on the user's machine.
    downloadBytes: number | null;
    // Audio format, given when the dataset has no download size
    format: string | null;
    references: ReferenceKind;
    contents: ContentId[];
    // Ids of the degradation classes, in order. Empty when the dataset has no classes.
    degradationClasses: string[];
    splits: DatasetSplit[];
    // null when the dataset has no clip to play on the page
    sample: DatasetSample | null;
    // Size of the sample archive. null when the dataset has none.
    sampleZipBytes: number | null;
    externalRecordings: ExternalRecording[];
}

export interface DatasetCatalog {
    datasets: Dataset[];
}
