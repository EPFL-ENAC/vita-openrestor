import type { DatasetId } from 'src/constants/datasets';
import type { SplitId } from 'src/types/datasets';

// Order of the splits in the download dialog and in the command: what a submission needs
// first (Test, Evaluation), then what training needs
export const DOWNLOAD_SPLIT_ORDER: readonly SplitId[] = [
    'test',
    'evaluation',
    'validation',
    'train',
];

// The splits that the dialog selects when it opens
export const DEFAULT_DOWNLOAD_SPLITS: readonly SplitId[] = ['test', 'evaluation'];

// Terminal command that downloads the chosen splits of one dataset
export function downloadCommand(datasetId: DatasetId, splits: readonly SplitId[]): string {
    const ordered = DOWNLOAD_SPLIT_ORDER.filter((split) => splits.includes(split));
    return `openrestor download ${datasetId} --split ${ordered.join(' ')}`;
}
