import type { TrackId } from 'src/constants/datasets';

// The Studio is the private workspace of a signed-in researcher: model cards, listening
// studies and API keys. Dates are ISO dates (2026-12-08).

export type ModelVisibility = 'private' | 'published';

// How much of a model version has results
export interface ModelCoverage {
    // classes: degradation classes with complete results (the Synthetic Simple tracks).
    // outputs: restored Test clips (the other tracks).
    unit: 'classes' | 'outputs';
    done: number;
    total: number;
}

// The clip that the play button of a card plays
export interface ModelPreviewClip {
    title: string;
    // Source and licence of the recording, e.g. "Free Music Archive • CC BY"
    credit: string;
    audio: { input: string; restored: string };
}

// One version of a model, with its private model card
export interface StudioModel {
    // Route parameter of the model card, e.g. harmonia-v2.1
    id: string;
    name: string;
    version: string;
    trackId: TrackId;
    updatedAt: string;
    visibility: ModelVisibility;
    audioUploaded: boolean;
    metricsIn: boolean;
    // A result link or a listening study exists for this version
    shared: boolean;
    coverage: ModelCoverage;
    // Public rating from blind votes. null until the version has one.
    rating: number | null;
    publicVotes: number;
    // Position on the public leaderboard and the view it is for. null when not ranked.
    rank: { position: number; view: string } | null;
    studyVotes: number;
    activeStudies: number;
    // null while the version has no restored audio
    preview: ModelPreviewClip | null;
}

// The numbers above the list of model cards
export interface StudioSummary {
    versions: number;
    published: number;
    private: number;
    // Versions with audio and metrics
    completeResults: number;
    publicVotes: number;
    studyVotes: number;
    // The best public rating among the versions. null when none is rated.
    best: { rating: number; label: string; rank: number } | null;
}

// A file that the "Create a model card" dialog lists
export type DraftFile =
    | { kind: 'audio'; name: string; wavFiles: number; degradationClass: string }
    | { kind: 'metrics'; name: string; split: string; runId: string };

// The checks that run on the two files before a card is created, in display order
export type PreflightCheck = 'track' | 'fingerprint' | 'coverage' | 'checksum';

// What the "Create a model card" dialog starts with: the files of the last local export and
// the state of their checks
export interface ModelCardDraft {
    name: string;
    version: string;
    // Versions that the select offers
    versions: string[];
    trackId: TrackId;
    degradationClass: string;
    files: DraftFile[];
    testOutputs: { done: number; total: number };
    checks: { id: PreflightCheck; state: 'passed' | 'running' }[];
}

export interface NewModelCard {
    name: string;
    version: string;
}

// Links that publishing asks for. Only the code link is required.
export interface PublishLinks {
    code: string;
    weights: string;
    paper: string;
}

// A model version as a study names it
export interface StudyModel {
    id: string;
    label: string;
}

export interface StudyOptions {
    // Listeners can also hear the degraded recording
    degradedInput: boolean;
    allowTie: boolean;
    // A and B must each play for at least one second before a vote
    shortListen: boolean;
}

// A blind A/B comparison that the owner shares with a link
export interface ListeningStudy {
    // Also the `study` parameter of the Arena link
    id: string;
    name: string;
    status: 'active' | 'closed';
    createdAt: string;
    options: StudyOptions;
    // The owner's version, and the version it is compared with
    model: StudyModel;
    opponent: StudyModel;
    votes: number;
    listeners: number;
    // Share of preference points won by `model`, 0 to 100. null until there are enough choices.
    score: number | null;
    choices: { done: number; needed: number };
}

export interface NewListeningStudy {
    name: string;
    modelId: string;
    opponentId: string;
    options: StudyOptions;
}

// A key for scripts. It can create private cards and upload results, nothing else.
export interface ApiKey {
    id: string;
    name: string;
    createdAt: string;
    // null until a script used the key
    lastUsedAt: string | null;
}

// Everything the Studio pages show, in one answer
export interface Studio {
    // The server's date, to write "today" in place of a date
    today: string;
    summary: StudioSummary;
    models: StudioModel[];
    studies: ListeningStudy[];
    apiKeys: ApiKey[];
    // Public versions that a study can compare with
    opponents: StudyModel[];
    cardDraft: ModelCardDraft;
}
