<template>
    <div class="datasets-table column no-wrap" role="table" :aria-label="t('datasets.table.label')">
        <div class="datasets-table__head row no-wrap items-center border-bottom-default" role="row">
            <span
                v-for="column in COLUMNS"
                :key="column"
                class="text-overline text-tertiary text-no-wrap"
                :class="`datasets-table__cell--${column}`"
                role="columnheader"
            >
                {{ t(`datasets.table.${column}`) }}
            </span>
            <!-- The design ends the header with an empty 16 px cell -->
            <span class="datasets-table__cell--end" aria-hidden="true" />
        </div>

        <div
            v-for="dataset in datasets"
            :key="dataset.id"
            class="datasets-table__row row no-wrap items-center border-bottom-subtle"
            :class="`datasets-table__row--${datasetById(dataset.id).tone}`"
            role="row"
        >
            <div class="datasets-table__cell--dataset row no-wrap items-center" role="cell">
                <span class="datasets-table__bar" aria-hidden="true" />
                <span class="text-h4 text-no-wrap">{{ datasetById(dataset.id).name }}</span>
            </div>
            <div class="datasets-table__cell--tracks datasets-table__badges row" role="cell">
                <app-badge v-for="track in tracksOf(dataset)" :key="track.id" :label="track.code" />
            </div>
            <span class="datasets-table__cell--sourceAudio text-body-sm text-secondary" role="cell">
                {{ t(`datasets.source.${dataset.source}.long`) }}
            </span>
            <span
                class="datasets-table__cell--size datasets-table__pre text-numeric-md"
                role="cell"
            >
                {{ sizeOf(dataset) }}
            </span>
            <div class="datasets-table__cell--references row no-wrap items-center" role="cell">
                <span
                    v-if="dataset.references === 'paired'"
                    class="datasets-table__paired row inline no-wrap items-center text-body-sm text-no-wrap"
                >
                    <app-icon name="check" :size="16" class="text-status-success" />
                    {{ t('datasets.references.paired') }}
                </span>
                <span v-else class="text-body-sm text-secondary text-no-wrap">
                    {{ t(`datasets.references.${dataset.references}`) }}
                </span>
            </div>
            <span class="datasets-table__cell--splits text-body-sm text-secondary" role="cell">
                {{ splitsOf(dataset) }}
            </span>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppBadge from 'components/AppBadge.vue';
import AppIcon from 'components/AppIcon.vue';
import { TRACKS, datasetById } from 'src/constants/datasets';
import type { Dataset } from 'src/types/datasets';
import { formatBytes } from './format';

// The three datasets side by side: tracks, source, size, references and splits
defineProps<{
    datasets: Dataset[];
}>();

const COLUMNS = ['dataset', 'tracks', 'sourceAudio', 'size', 'references', 'splits'] as const;

const { t, locale } = useI18n();

function tracksOf(dataset: Dataset) {
    return TRACKS.filter((track) => dataset.tracks.includes(track.id));
}

// "201 h  /  2.56 TB", or the hours alone when the dataset has no download size
function sizeOf(dataset: Dataset): string {
    const hours = t('datasets.hours', { count: dataset.hours });
    if (dataset.downloadBytes === null) {
        return hours;
    }
    return `${hours}  /  ${formatBytes(dataset.downloadBytes, locale.value)}`;
}

function splitsOf(dataset: Dataset): string {
    return dataset.splits.map((split) => t(`datasets.split.${split.id}.name`)).join(', ');
}
</script>

<style scoped lang="scss">
.datasets-table {
    min-width: 0;
    // Below the desktop width, the table keeps its columns and scrolls sideways
    overflow-x: auto;

    &__head {
        gap: var(--or-space-16);
        min-width: 1260px;
        padding-bottom: var(--or-space-8);
    }

    &__row {
        gap: var(--or-space-16);
        min-width: 1260px;
        padding: var(--or-space-16) 0;

        @each $tone in ('simple', 'multiple', 'live') {
            &--#{$tone} {
                --dataset-color: var(--or-dataset-#{$tone}-default);
            }
        }
    }

    &__bar {
        flex-shrink: 0;
        width: 4px;
        height: 36px;
        border-radius: var(--or-radius-full);
        background: var(--dataset-color);
    }

    &__badges {
        gap: var(--or-space-4);
    }

    &__paired {
        gap: var(--or-space-4);
    }

    &__pre {
        white-space: pre;
    }

    // Column widths, from the design
    &__cell--dataset {
        flex: 1 0 0;
        gap: var(--or-space-12);
        min-width: 0;
    }

    &__cell--tracks {
        flex: 0 0 190px;
    }

    &__cell--sourceAudio {
        flex: 0 0 200px;
    }

    &__cell--size {
        flex: 0 0 150px;
    }

    &__cell--references {
        flex: 0 0 170px;
    }

    &__cell--splits {
        flex: 0 0 230px;
    }

    &__cell--end {
        flex: 0 0 16px;
    }
}
</style>
