<template>
    <article
        :id="dataset.id"
        class="dataset-card row no-wrap items-start border-default rounded-xl"
    >
        <dataset-about class="col" :dataset="dataset" />

        <div class="dataset-card__side column no-wrap">
            <template v-if="dataset.sample">
                <dataset-sample-player :dataset-id="dataset.id" :sample="dataset.sample" />
                <dataset-split-list :splits="dataset.splits" />
            </template>
            <div v-else class="dataset-card__rebuild column no-wrap">
                <h3 class="text-h4">{{ t('datasets.rebuild.title') }}</h3>
                <p class="text-body-sm text-secondary">{{ t('datasets.rebuild.text') }}</p>
            </div>

            <div class="dataset-card__actions row">
                <app-button
                    variant="neutral"
                    icon="download"
                    :label="t('datasets.actions.downloadDataset')"
                    @click="emit('download', dataset.id)"
                />
                <app-button
                    class="dataset-card__extra"
                    icon="download"
                    :label="extraLabel"
                    @click="notice.preview()"
                />
            </div>

            <p v-if="note" class="text-body-sm text-tertiary">{{ note }}</p>

            <div
                v-if="dataset.externalRecordings.length > 0"
                class="dataset-card__listen column no-wrap items-start border-top-subtle"
            >
                <h3 class="text-label-md text-secondary">{{ t('datasets.rebuild.listen') }}</h3>
                <a
                    v-for="recording in dataset.externalRecordings"
                    :key="recording.url"
                    class="dataset-card__recording row inline no-wrap items-center text-body-md text-link"
                    :href="recording.url"
                    target="_blank"
                    rel="noopener"
                >
                    <span class="dataset-card__pre">
                        {{ joinBullet(recording.artist, recording.title) }}
                    </span>
                    <app-icon name="external" :size="14" />
                </a>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import { useNotice } from 'src/composables/useNotice';
import type { DatasetId } from 'src/constants/datasets';
import type { Dataset } from 'src/types/datasets';
import DatasetAbout from './DatasetAbout.vue';
import DatasetSamplePlayer from './DatasetSamplePlayer.vue';
import DatasetSplitList from './DatasetSplitList.vue';
import { formatBytes, joinBullet } from './format';

// One dataset: what it is on the left, how to hear it and get it on the right.
// A dataset with a sample clip shows its player and its splits. A dataset whose clips are
// rebuilt on the user's machine shows how, and where to hear the recordings.
const props = defineProps<{
    dataset: Dataset;
}>();

const emit = defineEmits<{ download: [id: DatasetId] }>();

const { t, locale } = useI18n();
const notice = useNotice();

// The second button: the sample archive with its size, or the credits when there is none.
// Neither has a file behind it in the design preview.
const extraLabel = computed(() => {
    if (props.dataset.sampleZipBytes === null) {
        return t('datasets.actions.credits');
    }
    return joinBullet(
        t('datasets.actions.sampleZip'),
        formatBytes(props.dataset.sampleZipBytes, locale.value),
    );
});

// Only a dataset with a full download and a sample archive has the note under the buttons
const note = computed(() => {
    if (props.dataset.downloadBytes === null || props.dataset.sampleZipBytes === null) {
        return null;
    }
    return t('datasets.note', { size: formatBytes(props.dataset.downloadBytes, locale.value) });
});
</script>

<style scoped lang="scss">
.dataset-card {
    gap: var(--or-space-48);
    padding: var(--or-space-32);

    &__side {
        flex: 0 0 516px;
        gap: var(--or-space-20);
        min-width: 0;
    }

    &__rebuild {
        gap: var(--or-space-4);
    }

    &__actions {
        gap: var(--or-space-8);
    }

    // Keeps the two spaces on each side of the bullet in the button label
    &__extra :deep(.q-btn__content) {
        white-space: pre;
    }

    &__listen {
        gap: var(--or-space-4);
        padding-top: var(--or-space-12);
    }

    &__recording {
        gap: var(--or-space-4);
    }

    &__pre {
        white-space: pre;
    }
}

// Below the desktop width, the two sides stack
@media (max-width: $breakpoint-sm-max) {
    .dataset-card {
        flex-direction: column;
        gap: var(--or-space-32);
        padding: var(--or-space-20);

        &__side {
            flex: 0 0 auto;
            width: 100%;
        }
    }
}
</style>
