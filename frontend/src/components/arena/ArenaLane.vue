<template>
    <div
        class="arena-lane row no-wrap items-center rounded-lg"
        :class="{ 'arena-lane--selected': selected, 'arena-lane--input': lane === 'input' }"
        @click="emit('select')"
    >
        <button
            type="button"
            class="arena-lane__label plain-button column no-wrap items-start"
            :aria-pressed="selected"
        >
            <span class="arena-lane__name row no-wrap items-center">
                <source-tag :source="lane" :state="selected ? 'selected' : 'idle'" />
                <span class="text-h4 text-default ellipsis">{{ title }}</span>
                <span v-if="version" class="text-mono-sm text-tertiary">{{ version }}</span>
            </span>
            <span class="arena-lane__meta arena-pre text-body-sm text-secondary">{{ meta }}</span>
            <span v-if="keys.length > 0" class="arena-lane__keys row no-wrap items-center">
                <kbd-key
                    v-for="key in keys"
                    :key="key"
                    :label="key"
                    :tone="selected ? 'accent' : 'default'"
                />
            </span>
        </button>

        <waveform-bars
            class="col"
            :peaks="peaks"
            :progress="progress"
            :height="lane === 'input' ? 44 : 96"
            :played="selected ? 'accent' : 'source-idle'"
            :seek-label="seekLabel"
            :value-text="valueText"
            @seek="(fraction) => emit('seek', fraction)"
        />

        <!-- Reveal only: the metrics of the version, or the same width left empty on the input lane -->
        <div v-if="showMetrics" class="arena-lane__metrics column no-wrap">
            <template v-if="revealed">
                <div
                    v-for="metric in revealed.metrics"
                    :key="metric.label"
                    class="row no-wrap items-center justify-between text-body-sm"
                >
                    <span v-if="metric.better" class="arena-pre text-default">
                        {{ t('arena.reveal.better', { metric: metric.label }) }}
                    </span>
                    <span v-else class="text-secondary">{{ metric.label }}</span>
                    <span class="text-numeric-md text-default">{{ metricValue(metric) }}</span>
                </div>
                <div
                    class="arena-lane__rating row no-wrap items-center justify-between border-top-subtle"
                >
                    <span class="text-body-sm text-secondary">{{ t('arena.reveal.rating') }}</span>
                    <span class="arena-lane__rating-value row no-wrap items-center">
                        <span class="text-numeric-lg text-default">{{ revealed.rating }}</span>
                        <template v-if="revealed.ratingDelta !== 0">
                            <app-icon :name="deltaIcon" :size="14" :class="deltaClass" />
                            <span class="text-numeric-md" :class="deltaClass">{{ deltaText }}</span>
                        </template>
                    </span>
                </div>
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import KbdKey from 'components/KbdKey.vue';
import SourceTag from 'components/SourceTag.vue';
import WaveformBars from 'components/WaveformBars.vue';
import type { ArenaLane, RevealMetric, RevealVersion } from 'src/types/arena';
import { formatDecimal } from 'src/utils/format';

// One lane of the comparison: the input, A or B. The lane that plays is the raised card
// with the red waveform; every lane shows the progress at the same position.
const props = withDefaults(
    defineProps<{
        lane: ArenaLane;
        selected: boolean;
        // "Restoration A" while the vote is blind, the model name after the reveal
        title: string;
        // Model version, after the reveal
        version?: string | undefined;
        // Line under the title: listening time, or the team
        meta: string;
        // Key caps under the meta line (none after the reveal)
        keys?: string[];
        peaks: number[];
        progress: number;
        // Accessible name and position of the waveform when it seeks
        seekLabel?: string | undefined;
        valueText?: string | undefined;
        // After the reveal: keep the width of the metrics column, and fill it for A and B
        showMetrics?: boolean;
        revealed?: RevealVersion | undefined;
    }>(),
    {
        version: undefined,
        keys: () => [],
        seekLabel: undefined,
        valueText: undefined,
        showMetrics: false,
        revealed: undefined,
    },
);

const emit = defineEmits<{ select: []; seek: [fraction: number] }>();

const { t, locale } = useI18n();

function metricValue(metric: RevealMetric): string {
    const value = formatDecimal(metric.value, metric.decimals, locale.value);
    return metric.unit ? t('arena.reveal.withUnit', { value, unit: metric.unit }) : value;
}

const gained = computed(() => (props.revealed?.ratingDelta ?? 0) > 0);
const deltaIcon = computed(() => (gained.value ? 'arrow-up' : 'arrow-down'));
const deltaClass = computed(() => (gained.value ? 'text-status-success' : 'text-status-danger'));
const deltaText = computed(() =>
    formatDecimal(Math.abs(props.revealed?.ratingDelta ?? 0), 1, locale.value),
);
</script>

<style scoped lang="scss">
.arena-lane {
    gap: var(--or-space-20);
    padding: var(--or-space-16) var(--or-space-20);
    cursor: pointer;

    &--input {
        padding-top: var(--or-space-8);
        padding-bottom: var(--or-space-8);
    }

    // The outline is an inner shadow, so the lanes keep their size when the selection moves
    &--selected {
        background: var(--or-bg-raised);
        box-shadow:
            inset 0 0 0 1px var(--or-border-medium),
            var(--or-elevation-2);
    }

    &__label {
        flex-shrink: 0;
        gap: var(--or-space-4);
        width: 170px;
    }

    &__name {
        gap: var(--or-space-8);
        max-width: 100%;
    }

    &__meta {
        width: 100%;
    }

    &__keys {
        gap: var(--or-space-4);
    }

    &__metrics {
        flex-shrink: 0;
        gap: var(--or-space-4);
        width: 170px;
    }

    &__rating {
        padding-top: var(--or-space-4);
    }

    &__rating-value {
        gap: var(--or-space-4);
    }
}

// Texts with a bullet keep the two spaces on each side of it, as in the design
.arena-pre {
    white-space: pre-wrap;
}
</style>
