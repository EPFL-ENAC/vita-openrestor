<template>
    <component
        :is="tag"
        :type="tag === 'button' ? 'button' : undefined"
        class="dataset-chip row inline no-wrap items-center text-label-md"
        :class="[
            `dataset-chip--${tone}`,
            { 'dataset-chip--selected': selected, 'plain-button': tag === 'button' },
        ]"
        :aria-pressed="tag === 'button' ? selected : undefined"
    >
        <span class="dataset-chip__dot" aria-hidden="true" />
        <span>{{ label }}</span>
    </component>
</template>

<script setup lang="ts">
// Chooses a dataset (Figma "Dataset chip"). Each dataset keeps its color wherever it appears:
// violet for Synthetic Simple, rose for Synthetic Multiple Blind, grey for Live Real.
// These colors belong to datasets only.
export type DatasetTone = 'simple' | 'multiple' | 'live';

withDefaults(
    defineProps<{
        label: string;
        tone: DatasetTone;
        selected?: boolean;
        // 'span' for a chip that only names the dataset and cannot be clicked
        tag?: 'button' | 'span';
    }>(),
    { selected: false, tag: 'button' },
);
</script>

<style scoped lang="scss">
.dataset-chip {
    flex-shrink: 0;
    gap: var(--or-space-8);
    height: 32px;
    padding: 0 var(--or-space-16) 0 var(--or-space-12);
    border: 1px solid var(--or-border-default);
    border-radius: var(--or-radius-full);
    color: var(--or-text-primary);
    white-space: nowrap;

    &__dot {
        width: 8px;
        height: 8px;
        border-radius: var(--or-radius-full);
        background: var(--dataset-color);
    }

    @each $tone in ('simple', 'multiple', 'live') {
        &--#{$tone} {
            --dataset-color: var(--or-dataset-#{$tone}-default);
        }
    }

    &--selected {
        border-color: var(--dataset-color);
        background: var(--dataset-color);
        color: var(--or-text-on-tone);

        .dataset-chip__dot {
            background: var(--or-text-on-tone);
        }
    }

    &.plain-button:not(.dataset-chip--selected):hover {
        background: var(--or-bg-muted);
    }
}
</style>
