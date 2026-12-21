<template>
    <nav v-if="compact" class="side-nav-compact row items-center" :aria-label="label">
        <template v-for="group in groups" :key="group.title">
            <router-link
                v-for="item in group.items"
                :key="item.label"
                :to="item.to"
                class="side-nav__item plain-link rounded-md"
                :class="item.active ? ACTIVE_CLASSES : IDLE_CLASSES"
                :aria-current="item.active ? 'page' : undefined"
                @click="emit('select', item)"
            >
                {{ item.label }}
            </router-link>
        </template>
    </nav>
    <nav v-else class="side-nav" :aria-label="label">
        <div class="side-nav__inner column no-wrap">
            <div v-for="group in groups" :key="group.title" class="side-nav__group column no-wrap">
                <span class="side-nav__title text-overline text-tertiary">{{ group.title }}</span>
                <router-link
                    v-for="item in group.items"
                    :key="item.label"
                    :to="item.to"
                    class="side-nav__item plain-link rounded-md"
                    :class="item.active ? ACTIVE_CLASSES : IDLE_CLASSES"
                    :aria-current="item.active ? 'page' : undefined"
                    @click="emit('select', item)"
                >
                    {{ item.label }}
                </router-link>
            </div>
            <slot />
        </div>
    </nav>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

// Left navigation of the documentation and of the account page: groups of links under a
// small title. The parent says which link is the current one. The default slot comes after
// the groups (the "Sign out" button of the account page). `compact` puts every link on one
// row without the titles, for small screens.
export interface SideNavItem {
    label: string;
    to: RouteLocationRaw;
    active: boolean;
}

export interface SideNavGroup {
    title: string;
    items: SideNavItem[];
}

withDefaults(
    defineProps<{
        // Accessible name of the navigation
        label: string;
        groups: SideNavGroup[];
        compact?: boolean;
    }>(),
    { compact: false },
);

const emit = defineEmits<{ select: [item: SideNavItem] }>();

const ACTIVE_CLASSES = 'side-nav__item--active bg-muted text-label-lg';
const IDLE_CLASSES = 'text-body-md text-secondary';
</script>

<style scoped lang="scss">
.side-nav-compact {
    gap: var(--or-space-4);
    padding: var(--or-space-16) var(--or-page-padding-x);
    border-bottom: 1px solid var(--or-border-subtle);
}

.side-nav {
    flex-shrink: 0;
    width: 288px;
    border-right: 1px solid var(--or-border-subtle);

    // Stays in view while the page scrolls
    &__inner {
        position: sticky;
        top: var(--or-top-nav-height);
        gap: var(--or-space-24);
        padding: var(--or-space-40) var(--or-space-24) var(--or-space-40) var(--or-page-padding-x);
    }

    &__group {
        gap: var(--or-space-4);
    }

    &__title {
        padding: 0 var(--or-space-12) var(--or-space-4);
    }

    &__item {
        padding: var(--or-space-8) var(--or-space-12);
        white-space: nowrap;

        &:hover {
            color: var(--or-text-primary) !important;
        }

        &--active {
            color: var(--or-text-primary);
        }
    }
}
</style>
