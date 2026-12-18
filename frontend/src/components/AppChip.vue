<template>
    <button
        type="button"
        class="app-chip plain-button row inline no-wrap items-center justify-center text-label-md"
        :class="{ 'app-chip--selected': selected }"
        :aria-pressed="selected"
    >
        {{ label }}
    </button>
</template>

<script setup lang="ts">
// Single-choice filters and segmented choices: track, degradation, status (Figma "Chip")
withDefaults(
    defineProps<{
        label: string;
        selected?: boolean;
    }>(),
    { selected: false },
);
</script>

<style scoped lang="scss">
.app-chip {
    flex-shrink: 0;
    height: 32px;
    padding: 0 var(--or-space-12);
    border: 1px solid var(--or-border-default);
    border-radius: var(--or-radius-full);
    color: var(--or-text-secondary);
    white-space: nowrap;

    &:hover {
        background: var(--or-bg-muted);
    }

    &--selected,
    &--selected:hover {
        border-color: var(--or-bg-inverse);
        background: var(--or-bg-inverse);
        color: var(--or-text-inverse);
    }
}
</style>
