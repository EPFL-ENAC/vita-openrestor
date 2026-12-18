<template>
    <button
        type="button"
        class="play-button plain-button row inline no-wrap items-center justify-center"
        :class="[
            `play-button--${tone}`,
            `play-button--${size}`,
            { 'play-button--playing': playing },
        ]"
        :aria-label="label ?? defaultLabel"
    >
        <app-icon :name="iconName" :size="ICON_SIZES[size]" />
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';

// The transport control (Figma "Play button"). Accent wherever sound can start, neutral
// inside dense lists.
const props = withDefaults(
    defineProps<{
        playing?: boolean;
        tone?: 'accent' | 'neutral';
        size?: 'lg' | 'md' | 'sm';
        // Accessible name. Default: "Play" or "Pause".
        label?: string | undefined;
    }>(),
    { playing: false, tone: 'accent', size: 'md', label: undefined },
);

const { t } = useI18n();

const ICON_SIZES = { lg: 28, md: 20, sm: 14 } as const;

const iconName = computed(() => (props.playing ? 'pause' : 'play'));
const defaultLabel = computed(() => (props.playing ? t('player.pause') : t('player.play')));
</script>

<style scoped lang="scss">
.play-button {
    flex-shrink: 0;
    border-radius: var(--or-radius-full);
    background: var(--or-accent-default);
    color: var(--or-text-on-accent);

    &--neutral {
        background: var(--or-bg-inverse);
        color: var(--or-text-inverse);
    }

    &--lg {
        width: 64px;
        height: 64px;
    }

    &--md {
        width: 44px;
        height: 44px;
    }

    &--sm {
        width: 32px;
        height: 32px;
    }

    // The play triangle sits slightly right of the center, as in the design
    &--lg:not(.play-button--playing) {
        padding-left: 3px;
    }

    &--md:not(.play-button--playing) {
        padding-left: var(--or-space-2);
    }

    &--sm:not(.play-button--playing) {
        padding-left: 1px;
    }

    &--accent:hover {
        background: var(--or-accent-hover);
    }
}
</style>
