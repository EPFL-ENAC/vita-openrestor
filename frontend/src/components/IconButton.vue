<template>
    <q-btn
        round
        unelevated
        :ripple="false"
        class="icon-button"
        :class="`icon-button--${variant}`"
        :aria-label="label"
    >
        <app-icon :name="icon" :size="iconSize" />
    </q-btn>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';
import type { IconName } from 'src/constants/icons';

// Round 40 px target for a single icon (Figma "Icon button").
// Every other q-btn attribute (to, href, disable, @click) passes through.
withDefaults(
    defineProps<{
        icon: IconName;
        // Accessible name: the button has no visible text
        label: string;
        variant?: 'ghost' | 'outline' | 'solid';
        iconSize?: number;
    }>(),
    { variant: 'ghost', iconSize: 20 },
);
</script>

<style scoped lang="scss">
.icon-button {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    min-width: 0;
    min-height: 0;
    padding: 0;
    color: var(--or-text-primary);

    &--outline {
        border: 1px solid var(--or-border-default);
    }

    &--solid {
        background: var(--or-bg-muted);
    }
}
</style>
