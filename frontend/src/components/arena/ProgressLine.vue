<template>
    <div
        class="progress-line"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="Math.round(value * 100)"
        :aria-label="label"
    >
        <div class="progress-line__fill" :style="{ width: `${value * 100}%` }" />
    </div>
</template>

<script setup lang="ts">
// Thin progress line of the side panel: the way to the next level, or through a study
defineProps<{
    // 0..1
    value: number;
    label: string;
}>();
</script>

<style scoped lang="scss">
.progress-line {
    width: 100%;
    height: 6px;
    border-radius: var(--or-radius-full);
    background: var(--or-bg-muted);

    &__fill {
        height: 6px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-inverse);
    }
}
</style>
