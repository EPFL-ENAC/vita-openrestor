<template>
    <span
        class="award-pill row inline no-wrap items-center rounded-full text-label-sm"
        :class="{ 'award-pill--earned': earned }"
    >
        <app-icon name="award" :size="14" />
        <span>{{ label }}</span>
    </span>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';

// A listener badge of one dataset (Bronze, Silver, Gold) with the ratings that earn it.
// Amber once earned, grey before.
withDefaults(
    defineProps<{
        label: string;
        earned?: boolean;
    }>(),
    { earned: false },
);
</script>

<style scoped lang="scss">
.award-pill {
    flex-shrink: 0;
    gap: var(--or-space-4);
    height: 28px;
    padding: 0 var(--or-space-8);
    background: var(--or-bg-muted);
    color: var(--or-text-tertiary);
    // The two spaces on each side of the bullet stay
    white-space: pre;

    &--earned {
        background: var(--or-status-warning-subtle);
        color: var(--or-status-warning-text);
    }
}
</style>
