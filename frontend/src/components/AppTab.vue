<template>
    <component
        :is="to ? RouterLink : 'button'"
        :to="to"
        :type="to ? undefined : 'button'"
        class="app-tab plain-button plain-link row inline no-wrap items-center justify-center text-label-lg"
        :class="{ 'app-tab--active': active }"
        :role="to ? undefined : 'tab'"
        :aria-selected="to ? undefined : active"
        :aria-current="to && active ? 'page' : undefined"
    >
        {{ label }}
    </component>
</template>

<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router';

// Sections inside a page (Figma "Tab"). The active tab carries the accent red underline.
// With `to` it is a link (the Studio navigation); without, a button that the parent
// listens to (@click).
withDefaults(
    defineProps<{
        label: string;
        active?: boolean;
        to?: RouteLocationRaw | undefined;
    }>(),
    { active: false, to: undefined },
);
</script>

<style scoped lang="scss">
.app-tab {
    flex-shrink: 0;
    height: 44px;
    padding: 0 var(--or-space-2);
    border-bottom: 2px solid transparent;
    color: var(--or-text-secondary);
    white-space: nowrap;

    &:hover {
        color: var(--or-text-primary);
    }

    &--active {
        border-bottom-color: var(--or-accent-default);
        color: var(--or-text-primary);
    }
}
</style>
