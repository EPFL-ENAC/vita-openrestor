<template>
    <div class="stat-block column no-wrap">
        <span class="text-overline text-tertiary">{{ label }}</span>
        <span class="text-numeric-xl" :class="valueClass">{{ value }}</span>
        <span v-if="note" class="text-body-sm text-secondary">{{ note }}</span>
    </div>
</template>

<script setup lang="ts">
// A key number with its label and a one-line note (Figma "Stat")
withDefaults(
    defineProps<{
        label: string;
        value: string;
        note?: string | undefined;
        // Extra class on the number (a status color for a pending value)
        valueClass?: string | undefined;
    }>(),
    { note: undefined, valueClass: undefined },
);
</script>

<style scoped lang="scss">
.stat-block {
    gap: var(--or-space-4);
    white-space: nowrap;
}
</style>
