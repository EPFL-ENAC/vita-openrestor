<template>
    <span
        class="app-badge row inline no-wrap items-center text-label-sm"
        :class="`app-badge--${tone}`"
    >
        <app-icon v-if="icon" :name="icon" :size="14" />
        <span v-else class="app-badge__dot" aria-hidden="true" />
        <span>{{ label }}</span>
    </span>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';
import type { IconName } from 'src/constants/icons';

// Status of a thing (Figma "Badge"): Private, Published, Active, Closed, Demo, Pilot, Pending.
export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

withDefaults(
    defineProps<{
        label: string;
        tone?: BadgeTone;
        // Replaces the dot (the listener badges show an award)
        icon?: IconName | undefined;
    }>(),
    { tone: 'neutral', icon: undefined },
);
</script>

<style scoped lang="scss">
.app-badge {
    flex-shrink: 0;
    gap: var(--or-space-4);
    height: 24px;
    padding: 0 var(--or-space-8);
    border-radius: var(--or-radius-full);
    background: var(--or-bg-muted);
    color: var(--or-text-secondary);
    white-space: nowrap;

    &__dot {
        width: 6px;
        height: 6px;
        border-radius: var(--or-radius-full);
        background: var(--or-text-tertiary);
    }

    &--accent {
        background: var(--or-accent-subtle);
        color: var(--or-accent-text);

        .app-badge__dot {
            background: var(--or-accent-default);
        }
    }

    @each $tone in ('success', 'warning', 'danger', 'info') {
        &--#{$tone} {
            background: var(--or-status-#{$tone}-subtle);
            color: var(--or-status-#{$tone}-text);

            .app-badge__dot {
                background: var(--or-status-#{$tone}-default);
            }
        }
    }
}
</style>
