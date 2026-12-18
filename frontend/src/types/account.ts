import type { DatasetId } from 'src/constants/datasets';

// The account page: listening profile, shared links, API keys and published models of the
// signed-in researcher.

// Listener levels, lowest first. A level measures participation only.
export type ListenerLevelId = 'listener' | 'regular' | 'specialist' | 'expert';

export interface ListenerLevel {
    id: ListenerLevelId;
    // Points that reach the level
    points: number;
    // Ratings that reach the level. null for the first level, which needs none.
    ratings: number | null;
}

// Badges of one dataset, lowest first
export type ListenerBadgeId = 'bronze' | 'silver' | 'gold';

export interface ListenerBadge {
    id: ListenerBadgeId;
    // Ratings on the dataset that earn the badge
    ratings: number;
    earned: boolean;
}

export interface DatasetListening {
    datasetId: DatasetId;
    // Confirmed ratings on this dataset
    ratings: number;
    badges: ListenerBadge[];
    // The next badge and the ratings still missing for it. null when every badge is earned.
    next: { badge: ListenerBadgeId; remaining: number } | null;
}

export interface ListeningProfile {
    level: ListenerLevelId;
    points: number;
    // The level after the current one. null at the last level.
    nextLevel: ListenerLevelId | null;
    // 0..1 share of the way from the current level to the next one
    levelProgress: number;
    levels: ListenerLevel[];
    datasets: DatasetListening[];
}

// What a shared link opens: a result with the names, a result without them (for paper
// reviewers), or a blind listening study
export type SharedLinkKind = 'named' | 'anonymized' | 'study';

export interface SharedLink {
    id: string;
    kind: SharedLinkKind;
    // The model version, or the name of the study
    name: string;
    url: string;
}

export interface ApiKey {
    id: string;
    name: string;
    // ISO date
    createdAt: string;
}

export interface PublishedModel {
    // Route parameter of the model version, e.g. harmonia-v2.0
    versionId: string;
    // Name and version as shown, e.g. "Harmonia v2.0"
    label: string;
}

export interface AccountData {
    listening: ListeningProfile;
    sharedLinks: SharedLink[];
    apiKeys: ApiKey[];
    publishedModels: PublishedModel[];
}
