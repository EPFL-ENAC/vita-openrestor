// Fake home endpoint backed by src/mocks/home.json.
// Swapping it for a real HTTP call later only changes this file.
import mock from 'src/mocks/home.json';
import audio from 'src/mocks/audio.json';
import type { HomeContent } from 'src/types/home';
import { respond } from './respond';

// GET /home: the benchmark in numbers and the comparison of the "Try one round" card
export function fetchHome(): Promise<HomeContent> {
    const content: HomeContent = {
        stats: mock.stats,
        round: {
            ...mock.round,
            // Every clip uses the same mock audio until the API serves real clips
            audio: { input: audio.degraded, a: audio.restored, b: audio.original },
        },
    };
    return respond(content);
}
