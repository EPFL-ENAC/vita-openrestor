<template>
    <aside class="on-this-page" :aria-label="t('docs.onThisPage')">
        <div class="on-this-page__inner column no-wrap">
            <span class="text-overline text-tertiary">{{ t('docs.onThisPage') }}</span>
            <router-link
                v-for="section in sections"
                :key="section.id"
                :to="{ hash: `#${section.id}` }"
                class="on-this-page__link plain-link text-body-sm"
                :class="section.id === activeId ? 'text-default' : 'text-secondary'"
                :aria-current="section.id === activeId ? 'location' : undefined"
                @click="onSelect(section.id)"
            >
                {{ section.label }}
            </router-link>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { scrollToSection } from './useScrollSpy';

// The list of the sections of an article, at its right. The entry of the section the reader
// is in shows in the primary text color.
export interface PageSection {
    id: string;
    label: string;
}

defineProps<{
    sections: PageSection[];
    activeId: string | null;
}>();

const { t } = useI18n();
const route = useRoute();

// The router scrolls to a new hash. A second click on the same entry changes no route, so
// it scrolls here.
function onSelect(id: string) {
    if (route.hash === `#${id}`) {
        scrollToSection(id);
    }
}
</script>

<style scoped lang="scss">
.on-this-page {
    flex-shrink: 0;
    width: 248px;

    // Stays in view while the page scrolls
    &__inner {
        position: sticky;
        top: var(--or-top-nav-height);
        gap: var(--or-space-8);
        padding: var(--or-space-48) var(--or-page-padding-x) var(--or-space-24) 0;
    }

    &__link {
        width: 200px;

        &:hover {
            color: var(--or-text-primary) !important;
        }
    }
}
</style>
