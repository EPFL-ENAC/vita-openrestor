import type { DatasetTone } from 'components/DatasetChip.vue';

// The three benchmark datasets, in display order, with the color each one keeps wherever it
// appears (violet, rose, grey). Names of datasets and tracks are proper names: they are the
// same in every language.
export const DATASETS = [
    { id: 'synthetic-simple', name: 'Synthetic Simple', tone: 'simple' },
    { id: 'synthetic-multiple-blind', name: 'Synthetic Multiple Blind', tone: 'multiple' },
    { id: 'live-real', name: 'Live Real', tone: 'live' },
] as const satisfies readonly { id: string; name: string; tone: DatasetTone }[];

export type DatasetId = (typeof DATASETS)[number]['id'];

// A track is one way to take part in a dataset. Models are ranked per track.
export const TRACKS = [
    { id: 'ssi', code: 'SSI', name: 'Synthetic Simple Informed', dataset: 'synthetic-simple' },
    { id: 'ssb', code: 'SSB', name: 'Synthetic Simple Blind', dataset: 'synthetic-simple' },
    {
        id: 'smb',
        code: 'SMB',
        name: 'Synthetic Multiple Blind',
        dataset: 'synthetic-multiple-blind',
    },
    { id: 'lr', code: 'LR', name: 'Live Real', dataset: 'live-real' },
] as const satisfies readonly { id: string; code: string; name: string; dataset: DatasetId }[];

export type TrackId = (typeof TRACKS)[number]['id'];

export function datasetById(id: DatasetId) {
    const dataset = DATASETS.find((d) => d.id === id);
    if (!dataset) {
        throw new Error(`Unknown dataset "${id}"`);
    }
    return dataset;
}
