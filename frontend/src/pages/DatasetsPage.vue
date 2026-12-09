<template>
    <workspace-page flush>
        <template v-if="catalog">
            <dataset-heading
                :dataset="catalog.dataset"
                :track-count="datasets.rankedTracks.length"
                :compact="!isDesktop"
            />

            <div
                class="datasets-page__body column no-wrap"
                :class="{ 'items-start': isDesktop, 'datasets-page__body--compact': !isDesktop }"
            >
                <track-tabs
                    :tracks="catalog.tracks"
                    :model-value="datasets.trackId"
                    :block="!isDesktop"
                    @update:model-value="datasets.selectTrack"
                />

                <template v-if="track">
                    <p class="text-body1 text-soft q-ma-none">
                        {{
                            t('datasets.trackIntro', {
                                track: track.name,
                                description: track.description,
                            })
                        }}
                    </p>

                    <!-- Full width, while the tabs and intro keep their own width on desktop -->
                    <split-card
                        v-for="split in track.splits"
                        :key="split.id"
                        class="self-stretch"
                        :track-id="track.id"
                        :split="split"
                        :compact="!isDesktop"
                        @play="play"
                        @download="downloadSplit"
                    />
                </template>
            </div>

            <download-dialog
                v-if="download"
                v-model="dialogOpen"
                :title="download.title"
                :size-bytes="download.sizeBytes"
                :command="syncCommand(catalog.dataset.storage, download.prefix)"
            />
        </template>

        <template v-if="catalog && track" #aside>
            <div class="datasets-page__panel column no-wrap">
                <h2 class="text-h6 q-ma-none">{{ t('datasets.trackDetails') }}</h2>
                <track-details :track="track" :dataset="catalog.dataset" />
                <action-button
                    block
                    tone="accent"
                    :label="`↓ ${t('datasets.download.all')}`"
                    :disable="!track.downloadPrefix"
                    :title="track.downloadPrefix ? undefined : t('datasets.download.notPublished')"
                    @click="downloadTrack"
                />
                <action-button
                    block
                    :label="`↓ ${t('datasets.recipes')}`"
                    @click="downloadRecipes"
                />
            </div>
        </template>
    </workspace-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { exportFile, useQuasar } from 'quasar';
import { useI18n } from 'vue-i18n';
import { useDatasetsStore } from 'src/stores/datasets';
import WorkspacePage from 'components/layout/WorkspacePage.vue';
import ActionButton from 'components/ActionButton.vue';
import TrackTabs from 'components/TrackTabs.vue';
import DatasetHeading from 'components/datasets/DatasetHeading.vue';
import SplitCard from 'components/datasets/SplitCard.vue';
import TrackDetails from 'components/datasets/TrackDetails.vue';
import DownloadDialog from 'components/datasets/DownloadDialog.vue';
import { syncCommand } from 'components/datasets/download';
import type { DatasetSample, SplitId, SplitPart } from 'src/types/datasets';

// Datasets: pick a track, then download its train and test splits or listen to sample clips
const $q = useQuasar();
const { t } = useI18n();
const datasets = useDatasetsStore();

const isDesktop = computed(() => $q.screen.gt.sm);
const catalog = computed(() => datasets.catalog);
const track = computed(() => datasets.track);

function play(splitId: SplitId, sample: DatasetSample) {
    return datasets.play(splitId, t(`datasets.splits.${splitId}.name`), sample);
}

// What the download dialog shows. It stays set while the dialog closes, so the content
// does not disappear during the close animation.
interface Download {
    title: string;
    sizeBytes: number | null;
    prefix: string;
}
const download = ref<Download | null>(null);
const dialogOpen = ref(false);

function openDownload(value: Download) {
    download.value = value;
    dialogOpen.value = true;
}

// Every split of the track, original and degraded
function downloadTrack() {
    if (!track.value?.downloadPrefix) {
        throw new Error('The track is not published');
    }
    const sizes = track.value.splits.map((s) => s.sizeBytes);
    openDownload({
        title: t('datasets.download.trackTitle', { track: track.value.name }),
        sizeBytes: sizes.every((size) => size !== null)
            ? sizes.reduce((sum, size) => sum + size, 0)
            : null,
        prefix: track.value.downloadPrefix,
    });
}

// One part of a split, or the whole split. Only the whole split has a known size.
function downloadSplit(splitId: SplitId, part: SplitPart | 'all') {
    const split = track.value?.splits.find((s) => s.id === splitId);
    if (!track.value || !split?.download) {
        throw new Error(`Split "${splitId}" is not published`);
    }
    const splitName = t(`datasets.splits.${splitId}.name`);
    openDownload(
        part === 'all'
            ? {
                  title: t('datasets.download.splitTitle', {
                      track: track.value.name,
                      split: splitName,
                  }),
                  sizeBytes: split.sizeBytes,
                  prefix: split.download.prefix,
              }
            : {
                  title: t('datasets.download.partTitle', {
                      track: track.value.name,
                      split: splitName,
                      part: t(`datasets.parts.${part}`),
                  }),
                  sizeBytes: null,
                  prefix: split.download.parts[part],
              },
    );
}

onMounted(async () => {
    if (!datasets.catalog) {
        await datasets.load();
    }
});

// Degradation list of the track, so a researcher can replicate each step
function downloadRecipes() {
    if (!catalog.value || !track.value) {
        throw new Error('No track selected');
    }
    const content = JSON.stringify(
        {
            track: track.value.id,
            version: catalog.value.dataset.version,
            versionsPerClip: track.value.versionsPerClip,
            degradations: track.value.degradations,
        },
        null,
        2,
    );
    const result = exportFile(
        `${track.value.id}-${catalog.value.dataset.version}.recipes.json`,
        content,
        'application/json',
    );
    if (result !== true) {
        throw result;
    }
}
</script>

<style scoped lang="scss">
.datasets-page {
    &__body {
        gap: var(--or-spacing-md);
        padding: var(--or-spacing-lg);

        &--compact {
            gap: var(--or-spacing-sm-md);
            padding: 0 var(--or-spacing-md) var(--or-spacing-lg);
        }
    }

    &__panel {
        gap: var(--or-spacing-md);
        padding-top: var(--or-spacing-xs);
    }
}
</style>
