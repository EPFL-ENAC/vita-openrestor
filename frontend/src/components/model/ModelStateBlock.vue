<template>
    <div
        class="model-state column no-wrap items-center text-center"
        :role="loading ? 'status' : undefined"
    >
        <q-spinner v-if="loading" size="24px" class="text-tertiary" />
        <app-icon v-else-if="icon" :name="icon" :size="24" class="text-tertiary" />
        <h2 class="text-h3">{{ title }}</h2>
        <p v-if="body" class="model-state__body text-body-md text-secondary">{{ body }}</p>
        <div v-if="$slots.default" class="model-state__actions row items-center justify-center">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';
import type { IconName } from 'src/constants/icons';

// The states of the model card that have no card to show: loading, error, not found, and a
// card without results. The buttons are the default slot.
withDefaults(
    defineProps<{
        title: string;
        body?: string | undefined;
        icon?: IconName | undefined;
        loading?: boolean;
    }>(),
    { body: undefined, icon: undefined, loading: false },
);
</script>

<style scoped lang="scss">
.model-state {
    gap: var(--or-space-12);
    padding: var(--or-space-64) var(--or-space-24);

    &__body {
        max-width: 520px;
    }

    &__actions {
        gap: var(--or-space-8);
        padding-top: var(--or-space-8);
    }
}
</style>
