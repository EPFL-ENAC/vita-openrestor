<template>
    <section class="model-pair column no-wrap bg-surface border-subtle rounded-xl">
        <div class="model-pair__header row items-center">
            <play-button size="lg" :playing="playing" :label="playLabel" @click="emit('toggle')" />
            <div class="model-pair__heading column no-wrap">
                <span class="text-overline text-tertiary">
                    {{ positionText }}
                </span>
                <h3 class="text-h3">{{ clip.title }}</h3>
                <p class="model-pair__attribution row items-center text-body-sm text-secondary">
                    <span>{{
                        t('model.pair.attribution', { source: clip.source, licence: clip.licence })
                    }}</span>
                    <span aria-hidden="true">•</span>
                    <a :href="clip.sourceUrl" target="_blank" rel="noopener" class="text-link">
                        {{ t('model.pair.source') }}
                    </a>
                    <span aria-hidden="true">•</span>
                    <a :href="clip.licenceUrl" target="_blank" rel="noopener" class="text-link">
                        {{ t('model.pair.licence') }}
                    </a>
                </p>
            </div>
            <q-space />
            <segmented-switch
                class="model-pair__switch"
                size="md"
                :model-value="source"
                :options="sourceOptions"
                :aria-label="t('model.pair.version')"
                @update:model-value="(key) => emit('update:source', key)"
            />
            <span class="text-numeric-md text-secondary">{{ time }}</span>
        </div>

        <div class="model-pair__lanes column no-wrap">
            <div
                v-for="lane in lanes"
                :key="lane.key"
                class="model-pair__lane row no-wrap items-center"
            >
                <div class="model-pair__lane-name row no-wrap items-center">
                    <source-tag v-if="lane.key === 'input'" source="input" :state="lane.tagState" />
                    <span
                        v-else
                        class="model-pair__wave-tag row items-center justify-center"
                        :class="{ 'model-pair__wave-tag--selected': lane.selected }"
                    >
                        <app-icon name="wave" :size="14" />
                    </span>
                    <span :class="lane.labelClass">{{ lane.label }}</span>
                </div>
                <waveform-bars
                    class="col"
                    :peaks="peaks"
                    :progress="progress"
                    :played="lane.played"
                    :seek-label="seekLabel"
                    :value-text="seekValue"
                    @seek="(fraction) => emit('seek', fraction)"
                />
            </div>
        </div>

        <p class="model-pair__note row no-wrap items-center text-body-sm text-tertiary">
            <app-icon name="info" :size="14" />
            <span>{{ t('model.pair.note') }}</span>
        </p>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import PlayButton from 'components/PlayButton.vue';
import SegmentedSwitch from 'components/SegmentedSwitch.vue';
import SourceTag from 'components/SourceTag.vue';
import WaveformBars from 'components/WaveformBars.vue';
import type { PairSource } from 'components/model/useModelPlayback';
import type { ModelClip } from 'src/types/models';
import { formatClock } from 'src/utils/time';
import { peaksFor } from 'src/utils/waveform';

// The featured listening pair: one Test clip with its two lanes, the degraded input and the
// restoration. Both lanes show the same position. The lane that plays is accent red, the
// other one is grey. The parent plays the sound; this component shows its state.
const props = defineProps<{
    clip: ModelClip;
    // 1-based place of the pair among the pairs of the track, and their number
    position: number;
    count: number;
    // The version that plays, or will play
    source: PairSource;
    // The clip is in the global player (it can seek)
    loaded: boolean;
    playing: boolean;
    // 0..1 share already played
    progress: number;
    currentSeconds: number;
}>();

const emit = defineEmits<{
    toggle: [];
    'update:source': [source: PairSource];
    seek: [fraction: number];
}>();

const { t } = useI18n();

const peaks = computed(() => peaksFor(props.clip.id));

// Two digits, as the list below numbers the pairs: Pair 01 of 10
const positionText = computed(() =>
    t('model.pair.position', {
        index: String(props.position).padStart(2, '0'),
        count: props.count,
    }),
);

const playLabel = computed(() => {
    const key = props.playing ? 'model.pair.pause' : 'model.pair.play';
    return t(key, { clip: props.clip.title });
});

const sourceOptions = computed<{ value: PairSource; label: string }[]>(() => [
    { value: 'input', label: t('source.name.input') },
    { value: 'restored', label: t('source.name.restored') },
]);

const clock = computed(() => ({
    current: formatClock(props.currentSeconds),
    total: formatClock(props.clip.durationSeconds),
}));
const time = computed(() => t('model.pair.time', clock.value));

// The waveforms seek only once the clip is in the player
const seekLabel = computed(() => (props.loaded ? t('model.pair.seek') : undefined));
const seekValue = computed(() => t('model.pair.seekValue', clock.value));

const lanes = computed(() =>
    (['input', 'restored'] as const).map((key) => {
        const selected = key === props.source;
        return {
            key,
            selected,
            label: t(`source.name.${key}`),
            tagState: selected ? ('selected' as const) : ('idle' as const),
            labelClass: selected ? 'text-label-md' : 'text-body-sm text-secondary',
            played: selected ? ('accent' as const) : ('source-idle' as const),
        };
    }),
);
</script>

<style scoped lang="scss">
.model-pair {
    gap: var(--or-space-20);
    padding: var(--or-space-24);

    &__header {
        gap: var(--or-space-16);
    }

    &__heading {
        gap: var(--or-space-2);
        min-width: 0;
    }

    &__attribution {
        gap: var(--or-space-4);
    }

    // The design's switch on this card is 32 px high, between the two sizes of the shared
    // component
    &__switch :deep(.segmented-switch__option) {
        height: 32px;
        padding: 0 var(--or-space-12);
    }

    &__lanes {
        gap: var(--or-space-12);
    }

    &__lane {
        gap: var(--or-space-16);
    }

    &__lane-name {
        flex-shrink: 0;
        gap: var(--or-space-8);
        width: 110px;
    }

    &__wave-tag {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        border-radius: var(--or-radius-sm);
        background: var(--or-source-idle-subtle);
        color: var(--or-source-idle-text);

        &--selected {
            background: var(--or-accent-subtle);
            color: var(--or-accent-text);
        }
    }

    &__note {
        gap: var(--or-space-8);
    }
}
</style>
