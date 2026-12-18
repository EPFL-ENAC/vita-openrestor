// Fake datasets endpoint backed by src/mocks/datasets.json.
// Swapping it for a real HTTP call later only changes this file.
import mock from 'src/mocks/datasets.json';
import audio from 'src/mocks/audio.json';
import type { DatasetCatalog } from 'src/types/datasets';
import { respond } from './respond';

// GET /datasets: the three benchmark datasets with their splits and their sample clip
export function fetchDatasetCatalog(): Promise<DatasetCatalog> {
    const catalog = {
        datasets: mock.datasets.map((dataset) => ({
            ...dataset,
            // Every sample uses the same mock audio until the API serves real clips
            sample: dataset.sample && {
                ...dataset.sample,
                audio: { clean: audio.original, degraded: audio.degraded },
            },
        })),
    };
    return respond(catalog as DatasetCatalog);
}
