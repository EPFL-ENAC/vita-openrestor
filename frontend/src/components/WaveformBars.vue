<template>
    <!-- A slider when it seeks (a player); a picture otherwise (a list row) -->
    <div
        class="waveform-bars relative-position row no-wrap items-center overflow-hidden"
        :class="[
            `waveform-bars--played-${played}`,
            `waveform-bars--rest-${rest}`,
            { 'waveform-bars--seekable': seekable },
        ]"
        :style="{ height: `${height}px` }"
        :role="seekable ? 'slider' : undefined"
        :tabindex="seekable ? 0 : undefined"
        :aria-label="seekable ? seekLabel : undefined"
        :aria-valuemin="seekable ? 0 : undefined"
        :aria-valuemax="seekable ? 100 : undefined"
        :aria-valuenow="seekable ? Math.round(progress * 100) : undefined"
        :aria-valuetext="seekable ? valueText : undefined"
        :aria-hidden="seekable ? undefined : true"
        @click="onClick"
        @keydown="onKeydown"
    >
        <q-resize-observer @resize="(size) => (width = size.width)" />
        <span
            v-for="(peak, index) in bars"
            :key="index"
            class="waveform-bars__bar"
            :class="{ 'waveform-bars__bar--played': index < playedBars }"
            :style="{ height: `${Math.max(MIN_BAR_HEIGHT, Math.round(peak * height))}px` }"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

// The timeline (Figma "Waveform"): thin bars centered on the time axis, 2 px wide and 2 px
// apart, with square ends. The played part takes the `played` color and the rest takes the
// `rest` color, so every lane of a comparison shows progress at the same position.
const props = withDefaults(
    defineProps<{
        // 0..1 values, resampled to fit the available width
        peaks: number[];
        // 0..1 share already played
        progress?: number;
        height?: number;
        // Color of the played bars: accent red on the lane that plays, dark grey on the other
        // lanes, or the color of a dataset on the datasets page
        played?: 'accent' | 'idle' | 'source-idle' | 'simple' | 'multiple' | 'live';
        // Color of the bars not played yet: light grey, or dark when nothing dims them
        rest?: 'muted' | 'idle';
        // Given only where the waveform seeks: its accessible name, the position read out
        // (for example "0:12 of 0:30") and the share of the clip that one arrow key moves
        // (5% when not given)
        seekLabel?: string | undefined;
        valueText?: string | undefined;
        step?: number | undefined;
    }>(),
    {
        progress: 0,
        height: 64,
        played: 'accent',
        rest: 'muted',
        seekLabel: undefined,
        valueText: undefined,
        step: undefined,
    },
);

const emit = defineEmits<{ seek: [fraction: number] }>();

// Bar width + gap, from the design
const BAR_WIDTH = 2;
const BAR_PITCH = 4;
const MIN_BAR_HEIGHT = 4;

const width = ref(0);

const bars = computed(() => {
    const count = Math.floor((width.value + BAR_PITCH - BAR_WIDTH) / BAR_PITCH);
    const source = props.peaks;
    if (count <= 0 || source.length === 0) {
        return [];
    }
    return Array.from({ length: count }, (_, i) => {
        const start = Math.floor((i * source.length) / count);
        const end = Math.max(start + 1, Math.floor(((i + 1) * source.length) / count));
        return Math.max(...source.slice(start, end));
    });
});

const playedBars = computed(() => Math.round(props.progress * bars.value.length));

const seekable = computed(() => props.seekLabel !== undefined);

function onClick(event: MouseEvent) {
    if (!seekable.value || width.value === 0) {
        return;
    }
    const target = event.currentTarget as HTMLElement;
    emit('seek', (event.clientX - target.getBoundingClientRect().left) / width.value);
}

// Arrows move by one step, Page Up / Page Down by a tenth, Home / End to either end
function onKeydown(event: KeyboardEvent) {
    if (!seekable.value) {
        return;
    }
    const step = props.step ?? 0.05;
    const targets: Record<string, number> = {
        ArrowRight: props.progress + step,
        ArrowLeft: props.progress - step,
        PageUp: props.progress + 0.1,
        PageDown: props.progress - 0.1,
        Home: 0,
        End: 1,
    };
    const target = targets[event.key];
    if (target === undefined) {
        return;
    }
    event.preventDefault();
    emit('seek', Math.min(1, Math.max(0, target)));
}
</script>

<style scoped lang="scss">
.waveform-bars {
    gap: 2px;
    min-width: 0;

    --wave-played: var(--or-wave-played);
    --wave-rest: var(--or-wave-muted);

    &--played-idle {
        --wave-played: var(--or-wave-idle);
    }

    &--played-source-idle {
        --wave-played: var(--or-source-idle-default);
    }

    @each $tone in ('simple', 'multiple', 'live') {
        &--played-#{$tone} {
            --wave-played: var(--or-dataset-#{$tone}-default);
        }
    }

    &--rest-idle {
        --wave-rest: var(--or-wave-idle);
    }

    &--seekable {
        cursor: pointer;
    }

    &__bar {
        flex: 0 0 2px;
        background: var(--wave-rest);

        &--played {
            background: var(--wave-played);
        }
    }
}
</style>
