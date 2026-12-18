<template>
    <div class="studio-figure column no-wrap">
        <span class="text-overline text-tertiary">{{ label }}</span>
        <span class="text-numeric-lg" :class="TONE_CLASSES[tone]">{{ value }}</span>
        <span v-if="note" class="text-body-sm text-secondary">{{ note }}</span>
    </div>
</template>

<script setup lang="ts">
// A small number with its label and an optional note, in a model card or a study card
const TONE_CLASSES = {
    default: 'text-default',
    // Something is still missing (no outputs, metrics pending)
    warning: 'text-status-warning',
    // No value yet
    muted: 'text-tertiary',
} as const;

withDefaults(
    defineProps<{
        label: string;
        value: string;
        note?: string | undefined;
        tone?: keyof typeof TONE_CLASSES;
    }>(),
    { note: undefined, tone: 'default' },
);
</script>

<style scoped lang="scss">
.studio-figure {
    gap: var(--or-space-2);
    white-space: nowrap;
}
</style>
