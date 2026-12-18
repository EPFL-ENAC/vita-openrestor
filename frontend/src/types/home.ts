// What the home page shows besides the leaderboard preview

// The benchmark in numbers
export interface HomeStats {
    datasets: number;
    datasetsVersion: string;
    tracks: number;
    degradationClasses: number;
    testClipsPerClass: number;
    publishedVersions: number;
    // Published versions that have a preference rating
    ratedVersions: number;
    blindVotes: number;
}

// The comparison of the "Try one round" card: one recording in three versions.
// Which model made A and which made B stays hidden.
export interface TryRound {
    // The id of the Arena round: a vote on the home page is a vote on this round
    id: string;
    title: string;
    artist: string;
    licence: string;
    durationSeconds: number;
    audio: { input: string; a: string; b: string };
}

export interface HomeContent {
    stats: HomeStats;
    round: TryRound;
}
