<template>
    <div
        class="try-lane row no-wrap items-center"
        :class="{ 'try-lane--selected bg-raised rounded-lg elevation-2': selected }"
        role="radio"
        tabindex="-1"
        :aria-checked="selected"
        :aria-label="label"
        @click="emit('select')"
    >
        <span class="try-lane__tag">
            <source-tag :source="source" :state="selected ? 'selected' : 'idle'" />
        </span>
        <span class="try-lane__label column no-wrap">
            <span :class="selected ? 'text-label-md' : 'text-body-sm text-secondary'">{{
                label
            }}</span>
            <span v-if="selected && playing" class="try-lane__playing text-overline">
                {{ t('home.round.playing') }}
            </span>
        </span>
        <span class="try-lane__key row no-wrap justify-end">
            <kbd-key :label="shortcut" :tone="selected ? 'accent' : 'default'" />
        </span>
        <waveform-bars
            class="try-lane__wave"
            :peaks="peaks"
            :progress="progress"
            :height="56"
            :played="selected ? 'accent' : 'idle'"
        />
        <q-space />
        <span class="text-mono-sm text-tertiary">{{ duration }}</span>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import KbdKey from 'components/KbdKey.vue';
import SourceTag, { type SourceId } from 'components/SourceTag.vue';
import WaveformBars from 'components/WaveformBars.vue';

// One version of the "Try one round" clip: the degraded input, restoration A or B.
// The lane that plays is raised and red. A click on the lane switches to its version.
defineProps<{
    source: SourceId;
    label: string;
    shortcut: string;
    selected: boolean;
    playing: boolean;
    peaks: number[];
    progress: number;
    // "0:30"
    duration: string;
}>();

const emit = defineEmits<{ select: [] }>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.try-lane {
    padding: var(--or-space-12);
    border: 1px solid transparent;
    cursor: pointer;

    &--selected {
        border-color: var(--or-border-medium);
    }

    &__tag {
        width: 30px;
        margin-right: var(--or-space-12);
    }

    &__label {
        gap: var(--or-space-2);
        width: 96px;
        overflow: hidden;
    }

    &__playing {
        color: var(--or-source-selected-text);
    }

    &__key {
        width: 34px;
        margin-right: var(--or-space-16);
    }

    &__wave {
        flex: 0 1 880px;
    }
}
</style>
