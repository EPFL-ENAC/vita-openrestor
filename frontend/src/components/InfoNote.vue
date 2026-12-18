<template>
    <div class="info-note row no-wrap items-start bg-surface rounded-lg">
        <app-icon name="info" :size="18" class="text-secondary" />
        <div class="col column no-wrap info-note__text">
            <span v-if="title" class="text-label-md">{{ title }}</span>
            <span class="text-body-sm text-secondary"><slot /></span>
        </div>
    </div>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';

// A note with the info icon on a sunken surface. The body text is the default slot.
withDefaults(
    defineProps<{
        title?: string | undefined;
    }>(),
    { title: undefined },
);
</script>

<style scoped lang="scss">
.info-note {
    gap: var(--or-space-12);
    padding: var(--or-space-16);

    &__text {
        gap: var(--or-space-2);
        min-width: 0;
    }
}
</style>
