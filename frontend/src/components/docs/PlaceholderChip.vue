<template>
    <span class="placeholder-chip rounded-sm text-body-sm text-tertiary">{{ label }}</span>
</template>

<script setup lang="ts">
// Marks a fact that the project has not given yet ("names to be added"): a dashed outline
defineProps<{
    label: string;
}>();
</script>

<style scoped lang="scss">
.placeholder-chip {
    display: inline-block;
    padding: var(--or-space-2) var(--or-space-8);
    border: 1px dashed var(--or-border-strong);
    white-space: nowrap;
}
</style>
