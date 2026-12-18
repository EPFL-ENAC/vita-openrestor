<template>
    <section
        class="sample-player column no-wrap bg-surface rounded-lg"
        :class="`sample-player--${tone}`"
        :aria-label="t('datasets.sample.label', { dataset: datasetName })"
    >
        <div class="sample-player__top row no-wrap items-center">
            <play-button class="sample-player__play" :playing="isPlaying" @click="togglePlay" />
            <div class="sample-player__names col column no-wrap">
                <span class="text-label-lg ellipsis">{{ sample.title }}</span>
                <span class="sample-player__pre text-body-sm text-secondary ellipsis">
                    {{ credit }}
                </span>
            </div>
            <segmented-switch
                class="sample-player__switch"
                size="md"
                :model-value="version"
                :options="versionOptions"
                @update:model-value="setVersion"
            />
        </div>

        <waveform-bars
            :peaks="peaks"
            :progress="progress"
            :height="56"
            :played="tone"
            rest="idle"
            :seek-label="isCurrent ? t('player.seek') : undefined"
            :value-text="positionText"
            @seek="(fraction) => player.seek(fraction)"
        />

        <div class="sample-player__bottom row items-center">
            <span class="text-numeric-md text-secondary text-no-wrap">{{ clock }}</span>
            <q-space />
            <span v-if="playError" class="text-body-sm text-status-danger" role="alert">
                {{ t('datasets.sample.playError') }}
            </span>
            <span class="sample-player__pre text-body-sm text-tertiary">{{ meta }}</span>
            <a
                class="sample-player__link text-body-sm"
                :href="sample.sourceUrl"
                target="_blank"
                rel="noopener"
            >
                {{ t('datasets.sample.source') }}
            </a>
            <a
                class="sample-player__link text-body-sm"
                :href="sample.licenceUrl"
                target="_blank"
                rel="noopener"
            >
                {{ t('datasets.sample.licence') }}
            </a>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import PlayButton from 'components/PlayButton.vue';
import SegmentedSwitch from 'components/SegmentedSwitch.vue';
import WaveformBars from 'components/WaveformBars.vue';
import { datasetById, type DatasetId } from 'src/constants/datasets';
import { usePlayerStore } from 'src/stores/player';
import type { DatasetSample } from 'src/types/datasets';
import { formatClock } from 'src/utils/time';
import { peaksFor } from 'src/utils/waveform';
import { joinBullet } from './format';

// One clip of a dataset to play on the page, in its clean and its degraded version.
// It plays through the global player, so only one clip plays at a time, but it stays out of
// the player bar: this card is its player.
type SampleVersion = 'clean' | 'degraded';

const props = defineProps<{
    datasetId: DatasetId;
    sample: DatasetSample;
}>();

const { t } = useI18n();
const player = usePlayerStore();

const datasetName = computed(() => datasetById(props.datasetId).name);
const tone = computed(() => datasetById(props.datasetId).tone);
const trackId = computed(() => `datasets/${props.datasetId}/${props.sample.id}`);
const peaks = computed(() => peaksFor(trackId.value));
const credit = computed(() => joinBullet(props.sample.artist, props.sample.licence));

// "Validation  •  Noise", or "combined degradations" when the clip mixes several classes
const meta = computed(() =>
    joinBullet(
        t(`datasets.split.${props.sample.split}.name`),
        props.sample.degradation === null
            ? t('datasets.sample.combined')
            : t(`datasets.class.${props.sample.degradation}`),
    ),
);

const isCurrent = computed(() => player.track?.id === trackId.value);
const isPlaying = computed(() => isCurrent.value && player.isPlaying);
const progress = computed(() => (isCurrent.value ? player.progress : 0));

// The version this card starts with. Once the clip is in the player, the player has the
// last word on the version.
const chosenVersion = ref<SampleVersion>('degraded');
const version = computed<SampleVersion>(() => {
    const key = player.sourceKey;
    if (isCurrent.value && (key === 'clean' || key === 'degraded')) {
        return key;
    }
    return chosenVersion.value;
});

const versionOptions = computed(() => [
    { value: 'clean' as const, label: t('source.name.clean') },
    { value: 'degraded' as const, label: t('source.name.degraded') },
]);

const position = computed(() => formatClock(isCurrent.value ? player.currentTime : 0));
const total = computed(() =>
    formatClock(
        isCurrent.value && player.duration > 0 ? player.duration : props.sample.durationSeconds,
    ),
);
const clock = computed(() => `${position.value} / ${total.value}`);
const positionText = computed(() =>
    t('player.position', { current: position.value, total: total.value }),
);

const playError = ref(false);

async function togglePlay() {
    playError.value = false;
    try {
        if (isCurrent.value) {
            await player.toggle();
            return;
        }
        await player.load(
            {
                id: trackId.value,
                title: props.sample.title,
                subtitle: credit.value,
                sources: [
                    { key: 'clean', url: props.sample.audio.clean },
                    { key: 'degraded', url: props.sample.audio.degraded },
                ],
                peaks: peaks.value,
                docked: false,
            },
            chosenVersion.value,
        );
    } catch (e: unknown) {
        playError.value = true;
        throw e;
    }
}

async function setVersion(next: SampleVersion) {
    chosenVersion.value = next;
    if (isCurrent.value) {
        await player.setSource(next);
    }
}

// No other page shows this clip, so it stops when the card goes away
onBeforeUnmount(() => {
    if (isCurrent.value) {
        player.unload();
    }
});
</script>

<style scoped lang="scss">
.sample-player {
    gap: var(--or-space-16);
    padding: var(--or-space-20);

    @each $tone in ('simple', 'multiple', 'live') {
        &--#{$tone} {
            --dataset-color: var(--or-dataset-#{$tone}-default);
            --dataset-text: var(--or-dataset-#{$tone}-text);
        }
    }

    &__top {
        gap: var(--or-space-12);
    }

    // The play control takes the color of the dataset here, not the accent red
    &__play.play-button {
        background: var(--dataset-color);
        color: var(--or-text-on-accent);

        &:hover {
            background: var(--dataset-color);
        }
    }

    &__names {
        min-width: 0;
    }

    &__pre {
        white-space: pre;
    }

    // 32 px segments, between the two sizes of the shared switch
    &__switch :deep(.segmented-switch__option) {
        height: 32px;
        padding: 0 var(--or-space-12);
    }

    &__bottom {
        gap: var(--or-space-4) var(--or-space-12);
    }

    &__link {
        color: var(--dataset-text);
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }
    }
}
</style>
