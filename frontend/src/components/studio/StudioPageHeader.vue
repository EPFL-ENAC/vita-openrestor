<template>
    <header class="studio-header row items-end">
        <div class="studio-header__text column no-wrap">
            <h1 class="text-h1">{{ title }}</h1>
            <p
                class="studio-header__intro text-body-md text-secondary"
                :class="{ 'studio-header__intro--wide': wide }"
            >
                {{ intro }}
            </p>
        </div>
        <q-space />
        <slot />
    </header>
</template>

<script setup lang="ts">
// Top of a Studio page: title, one paragraph, and the main action of the page (default slot)
withDefaults(
    defineProps<{
        title: string;
        intro: string;
        // A longer paragraph, on the pages without a help panel
        wide?: boolean;
    }>(),
    { wide: false },
);
</script>

<style scoped lang="scss">
.studio-header {
    gap: var(--or-space-16);

    &__text {
        gap: var(--or-space-8);
        min-width: 0;
    }

    &__intro {
        max-width: 600px;

        &--wide {
            max-width: 640px;
        }
    }
}
</style>
