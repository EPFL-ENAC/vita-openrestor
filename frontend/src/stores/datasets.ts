import { ref } from 'vue';
import { defineStore } from 'pinia';
import { fetchDatasetCatalog } from 'src/api/datasets';
import type { DatasetId } from 'src/constants/datasets';
import type { Dataset } from 'src/types/datasets';

export type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

// The datasets catalog, shared by the Datasets page and its download dialog.
// It loads once; a later visit to the page reuses it.
export const useDatasetsStore = defineStore('datasets', () => {
    const datasets = ref<Dataset[]>([]);
    const status = ref<LoadStatus>('idle');

    async function load() {
        if (status.value === 'ready' || status.value === 'loading') {
            return;
        }
        status.value = 'loading';
        try {
            const catalog = await fetchDatasetCatalog();
            datasets.value = catalog.datasets;
            status.value = 'ready';
        } catch (e: unknown) {
            status.value = 'error';
            throw e;
        }
    }

    function byId(id: DatasetId): Dataset {
        const dataset = datasets.value.find((d) => d.id === id);
        if (!dataset) {
            throw new Error(`Dataset "${id}" is not in the catalog`);
        }
        return dataset;
    }

    return { datasets, status, load, byId };
});
