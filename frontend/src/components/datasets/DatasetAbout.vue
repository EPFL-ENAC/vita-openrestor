<template>
    <div class="dataset-about column no-wrap" :class="`dataset-about--${tone}`">
        <header class="dataset-about__head column no-wrap">
            <div class="dataset-about__kicker row no-wrap items-center">
                <span class="dataset-about__dot" aria-hidden="true" />
                <span class="dataset-about__pre text-overline text-tertiary">{{ kicker }}</span>
            </div>
            <h2 class="text-h2">{{ name }}</h2>
            <p class="text-body-md text-secondary">{{ t(`datasets.description.${dataset.id}`) }}</p>
        </header>

        <dl class="dataset-about__facts row">
            <div v-for="fact in facts" :key="fact.label" class="dataset-about__fact column no-wrap">
                <dt class="text-overline text-tertiary">{{ fact.label }}</dt>
                <dd class="dataset-about__value text-label-lg">{{ fact.value }}</dd>
            </div>
        </dl>

        <section class="column no-wrap">
            <h3 class="dataset-about__title text-label-md text-secondary">
                {{ t('datasets.contents.title') }}
            </h3>
            <div
                v-for="content in dataset.contents"
                :key="content"
                class="dataset-about__row row no-wrap items-start border-top-subtle"
            >
                <span class="dataset-about__term text-label-md">
                    {{ t(`datasets.contents.name.${content}`) }}
                </span>
                <span class="col text-body-sm text-secondary">
                    {{ t(`datasets.contents.text.${dataset.id}.${content}`) }}
                </span>
            </div>
        </section>

        <section class="column no-wrap">
            <h3 class="dataset-about__title text-label-md text-secondary">
                {{ t('datasets.tracks.title', tracks.length) }}
            </h3>
            <div
                v-for="track in tracks"
                :key="track.id"
                class="dataset-about__row row no-wrap items-start border-top-subtle"
            >
                <span class="dataset-about__term text-label-md">
                    {{ track.name }} ({{ track.code }})
                </span>
                <span class="col text-body-sm text-secondary">
                    {{ t(`datasets.tracks.text.${track.id}`) }}
                </span>
            </div>
        </section>

        <section
            v-if="dataset.degradationClasses.length > 0"
            class="dataset-about__classes column no-wrap"
        >
            <h3 class="text-label-md text-secondary">
                {{ t('datasets.classes.title', { count: dataset.degradationClasses.length }) }}
            </h3>
            <ol class="dataset-about__chips row">
                <li
                    v-for="(degradation, index) in dataset.degradationClasses"
                    :key="degradation"
                    class="dataset-about__chip row no-wrap items-center bg-muted rounded-full"
                >
                    <span class="text-mono-sm text-tertiary" aria-hidden="true">
                        {{ String(index + 1).padStart(2, '0') }}
                    </span>
                    <span class="text-label-sm text-no-wrap">
                        {{ t(`datasets.class.${degradation}`) }}
                    </span>
                </li>
            </ol>
        </section>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { TRACKS, datasetById } from 'src/constants/datasets';
import type { Dataset } from 'src/types/datasets';
import { formatBytes, joinBullet } from './format';

// Left side of a dataset card: what the dataset is, its key facts, its audio contents,
// its tracks and its degradation classes
const props = defineProps<{
    dataset: Dataset;
}>();

const { t, locale } = useI18n();

const name = computed(() => datasetById(props.dataset.id).name);
const tone = computed(() => datasetById(props.dataset.id).tone);
const tracks = computed(() => TRACKS.filter((track) => props.dataset.tracks.includes(track.id)));

// "Dataset 01  •  version 1.0"
const kicker = computed(() =>
    joinBullet(
        t('datasets.card.number', { number: String(props.dataset.number).padStart(2, '0') }),
        t('datasets.card.version', { version: props.dataset.version }),
    ),
);

// The fourth fact is the size of the full download, or the audio format when the clips
// are rebuilt on the user's machine
const lastFact = computed(() => {
    if (props.dataset.downloadBytes !== null) {
        return {
            label: t('datasets.facts.fullDownload'),
            value: formatBytes(props.dataset.downloadBytes, locale.value),
        };
    }
    if (props.dataset.format === null) {
        throw new Error(`Dataset "${props.dataset.id}" has no download size and no format`);
    }
    return { label: t('datasets.facts.format'), value: props.dataset.format };
});

const facts = computed(() => [
    {
        label: t('datasets.facts.audio'),
        value: t(`datasets.source.${props.dataset.source}.short`),
    },
    {
        label: t('datasets.facts.size'),
        value: t(`datasets.recordings.${props.dataset.recordings}`, { hours: props.dataset.hours }),
    },
    {
        label: t('datasets.facts.clipLength'),
        value: t('datasets.seconds', { count: props.dataset.clipSeconds }),
    },
    lastFact.value,
]);
</script>

<style scoped lang="scss">
.dataset-about {
    gap: var(--or-space-24);
    min-width: 0;

    @each $tone in ('simple', 'multiple', 'live') {
        &--#{$tone} {
            --dataset-color: var(--or-dataset-#{$tone}-default);
        }
    }

    &__head {
        gap: var(--or-space-8);
    }

    &__kicker {
        gap: var(--or-space-8);
    }

    &__dot {
        flex-shrink: 0;
        width: 10px;
        height: 10px;
        border-radius: var(--or-radius-full);
        background: var(--dataset-color);
    }

    &__pre {
        white-space: pre;
    }

    &__facts {
        gap: var(--or-space-16) var(--or-space-40);
        margin: 0;
    }

    &__fact {
        gap: var(--or-space-2);
        white-space: nowrap;
    }

    &__value {
        margin: 0;
    }

    &__title {
        padding-bottom: var(--or-space-8);
    }

    &__row {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__term {
        flex: 0 0 150px;
    }

    &__classes {
        gap: var(--or-space-12);
    }

    &__chips {
        gap: var(--or-space-4);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__chip {
        gap: var(--or-space-4);
        padding: var(--or-space-4) var(--or-space-8);
    }
}
</style>
