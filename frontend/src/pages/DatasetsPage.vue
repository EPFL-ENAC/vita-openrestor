<template>
    <main class="datasets-page page-column column no-wrap">
        <header class="datasets-page__header row items-end">
            <div class="datasets-page__heading column no-wrap">
                <h1 class="text-h1">{{ t('datasets.title') }}</h1>
                <p class="text-body-md text-secondary">{{ t('datasets.intro') }}</p>
            </div>
            <q-space />
            <div class="datasets-page__actions row no-wrap items-center">
                <router-link
                    :to="{ name: 'docs-protocol' }"
                    class="datasets-page__pre text-label-md text-link"
                >
                    {{ runLocallyLabel }}
                </router-link>
                <app-button
                    variant="neutral"
                    icon="download"
                    :label="t('datasets.downloadData')"
                    :disable="store.status !== 'ready' || store.datasets.length === 0"
                    @click="openDownload(DATASETS[0].id)"
                />
            </div>
        </header>

        <div
            v-if="store.status === 'error'"
            class="datasets-page__state column no-wrap items-start"
            role="alert"
        >
            <p class="text-body-md text-status-danger">{{ t('datasets.loadError') }}</p>
            <app-button :label="t('datasets.retry')" @click="store.load()" />
        </div>
        <p v-else-if="store.status !== 'ready'" class="text-body-md text-secondary" role="status">
            {{ t('datasets.loading') }}
        </p>
        <p v-else-if="store.datasets.length === 0" class="text-body-md text-secondary">
            {{ t('datasets.empty') }}
        </p>
        <template v-else>
            <datasets-table :datasets="store.datasets" />
            <dataset-card
                v-for="dataset in store.datasets"
                :key="dataset.id"
                :dataset="dataset"
                @download="openDownload"
            />
            <download-dialog v-model="downloadOpen" :initial-dataset="downloadDataset" />
        </template>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import DatasetCard from 'components/datasets/DatasetCard.vue';
import DatasetsTable from 'components/datasets/DatasetsTable.vue';
import DownloadDialog from 'components/datasets/DownloadDialog.vue';
import { DATASETS, type DatasetId } from 'src/constants/datasets';
import { useDatasetsStore } from 'src/stores/datasets';

const { t } = useI18n();
const store = useDatasetsStore();

// "Run and score locally  →": the design sets the arrow two spaces after the text
const runLocallyLabel = computed(() => `${t('datasets.runLocally')}  →`);

// The download dialog opens on the dataset of the button that was clicked
const downloadOpen = ref(false);
const downloadDataset = ref<DatasetId>(DATASETS[0].id);

function openDownload(id: DatasetId) {
    downloadDataset.value = id;
    downloadOpen.value = true;
}

onMounted(() => store.load());
</script>

<style scoped lang="scss">
.datasets-page {
    gap: var(--or-space-40);
    padding-top: var(--or-space-40);
    padding-bottom: var(--or-space-64);

    &__header {
        gap: var(--or-space-16);
    }

    &__heading {
        gap: var(--or-space-8);
        max-width: 640px;
    }

    &__actions {
        gap: var(--or-space-16);
    }

    &__pre {
        white-space: pre;
    }

    &__state {
        gap: var(--or-space-12);
    }
}
</style>
