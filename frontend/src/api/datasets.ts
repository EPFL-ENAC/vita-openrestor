// Fake datasets endpoints backed by src/mocks/datasets.json.
// Swapping them for real HTTP calls later only changes this file.
import mock from 'src/mocks/datasets.json';
import audio from 'src/mocks/audio.json';
import type { DatasetCatalog, DatasetSplit, SplitPart } from 'src/types/datasets';
import { respond } from './respond';

// GET /datasets
export function fetchCatalog(): Promise<DatasetCatalog> {
    const catalog: DatasetCatalog = {
        ...mock,
        tracks: mock.tracks.map((track) => ({
            ...track,
            splits: track.splits.map((split) => ({
                ...split,
                id: split.id as DatasetSplit['id'],
                parts: split.parts as SplitPart[],
                // A clip without its own audio (not published yet) uses the mock audio
                samples: split.samples.map((sample) => ({
                    ...sample,
                    audio:
                        'audio' in sample
                            ? sample.audio
                            : { original: audio.original, degraded: audio.degraded },
                })),
            })),
        })),
    };
    return respond(catalog);
}
