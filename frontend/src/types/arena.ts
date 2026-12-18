import type { DatasetId } from 'src/constants/datasets';

// The three things a listener can hear in a comparison, and the three possible answers
export type ArenaLane = 'input' | 'a' | 'b';
export type ArenaChoice = 'a' | 'b' | 'tie';

// What listeners can hear, and how they can answer (the "Comparison setup" dialog).
// The owner of a listening study fixes these three values for the study.
export interface ComparisonSetup {
    // Listeners can also hear the damaged recording
    playInput: boolean;
    // false: every answer is a forced choice
    allowTie: boolean;
    // A and B each need one second of listening before a vote
    shortListen: boolean;
}

export interface ArenaClip {
    title: string;
    artist: string;
    licence: string;
    dataset: { id: DatasetId; name: string };
    durationSeconds: number;
}

// One blind comparison. It carries no model name: the names come with the reveal.
export interface ArenaRound {
    id: string;
    number: number;
    clip: ArenaClip;
    // Audio URL of each lane
    audio: Record<ArenaLane, string>;
    // The same illustrative waveform for every lane, so the picture gives nothing away (0..1)
    peaks: number[];
}

export interface RevealMetric {
    label: string;
    value: number;
    // Number of decimals to show
    decimals: number;
    // 'dB' or an empty string
    unit: string;
    // true on the version with the better value
    better: boolean;
}

export interface RevealVersion {
    model: string;
    version: string;
    team: string;
    metrics: RevealMetric[];
    rating: number;
    // How this vote moved the rating
    ratingDelta: number;
    // Share of the listeners who preferred this version, in percent
    listenerShare: number;
}

// The answer to a confirmed vote: who A and B were, and how they compare
export interface ArenaReveal {
    roundId: string;
    choice: ArenaChoice;
    pointsEarned: number;
    // Points of the session, this vote included
    sessionPoints: number;
    versions: Record<'a' | 'b', RevealVersion>;
    // Measured peaks of each version (0..1)
    peaks: Record<ArenaLane, number[]>;
}

export type ListenerLevel = 'listener' | 'regular' | 'specialist' | 'expert';
export type BadgeTier = 'bronze' | 'silver' | 'gold';

export interface ListenerBadge {
    tier: BadgeTier;
    // Short name of the dataset, as the badge shows it
    dataset: string;
    earned: boolean;
}

// Listening progress of the visitor. Levels measure participation only.
export interface ListenerProfile {
    level: ListenerLevel;
    points: number;
    // Points at which the current level starts and at which the next one starts
    levelPoints: number;
    nextLevel: ListenerLevel;
    nextLevelPoints: number;
    ratingsToNextLevel: number;
    // Share of the way from the current level to the next one, 0..1
    levelProgress: number;
    badges: ListenerBadge[];
}

// A comparison the listener already confirmed
export interface CompletedRound {
    number: number;
    clipTitle: string;
    choice: ArenaChoice;
    // Share of the listeners for A and for B, in percent. null in a study: no split is shown.
    listenerSplit: [number, number] | null;
}

export interface ArenaSession {
    profile: ListenerProfile;
    pointsPerRating: number;
    // Points earned in this session
    points: number;
    // Newest first
    completed: CompletedRound[];
}

// A listening study, as an invited listener sees it
export interface ListenerStudy {
    id: string;
    setup: ComparisonSetup;
    total: number;
    // Oldest first
    choices: CompletedRound[];
    // The comparison to answer next. null when every comparison has an answer.
    comparison: ArenaRound | null;
}
