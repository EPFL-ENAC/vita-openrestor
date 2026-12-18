<template>
    <section class="studio-help column no-wrap bg-surface rounded-lg">
        <h2 class="text-h4">{{ title }}</h2>
        <slot />
        <template v-for="section in sections" :key="section.title">
            <div class="studio-help__divider" aria-hidden="true" />
            <h3 class="text-label-md">{{ section.title }}</h3>
            <p class="text-body-sm text-secondary">{{ section.text }}</p>
        </template>
        <router-link :to="linkTo" class="studio-help__link text-label-md text-link">
            {{ linkLabel }}
            <span class="studio-help__arrow" aria-hidden="true">→</span>
        </router-link>
    </section>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

// Help panel next to the content of a Studio page: a title, a first block (default slot),
// sections split by lines, and a link to read more.
defineProps<{
    title: string;
    sections: { title: string; text: string }[];
    linkLabel: string;
    linkTo: RouteLocationRaw;
}>();
</script>

<style scoped lang="scss">
.studio-help {
    gap: var(--or-space-16);
    padding: var(--or-space-24);

    &__divider {
        height: 1px;
        background: var(--or-border-subtle);
    }

    &__link {
        align-self: flex-start;
    }

    &__arrow {
        margin-left: var(--or-space-4);
    }
}
</style>
