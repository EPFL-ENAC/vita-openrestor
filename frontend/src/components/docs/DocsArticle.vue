<template>
    <div class="docs-article row no-wrap items-stretch">
        <article class="docs-article__main col">
            <div class="docs-article__column column no-wrap">
                <p class="docs-article__overline text-overline text-accent">{{ overline }}</p>
                <h1 class="text-h1">{{ title }}</h1>
                <p class="text-body-lg text-secondary">{{ lead }}</p>
                <slot />
            </div>
        </article>
        <on-this-page class="docs-article__aside" :sections="sections" :active-id="activeId" />
    </div>
</template>

<script setup lang="ts">
import OnThisPage, { type PageSection } from './OnThisPage.vue';
import { useScrollSpy } from './useScrollSpy';

// One page of the documentation: the article column and, at its right, the list of its
// sections. The sections themselves are DocsSection components in the default slot.
const props = defineProps<{
    // Small red line above the title, for example "Docs  •  Get started"
    overline: string;
    title: string;
    lead: string;
    // In page order. Each id is the id of a DocsSection.
    sections: PageSection[];
}>();

const { activeId } = useScrollSpy(() => props.sections.map((section) => section.id));
</script>

<style scoped lang="scss">
.docs-article {
    min-width: 0;

    &__main {
        min-width: 0;
        padding: var(--or-space-48) var(--or-space-32) var(--or-space-96) var(--or-space-64);
    }

    &__column {
        gap: var(--or-space-16);
        max-width: 720px;
    }

    // The two spaces on each side of the bullet stay
    &__overline {
        white-space: pre;
    }
}

// The list of sections needs room next to the 720 px column
@media (max-width: 1199px) {
    .docs-article__aside {
        display: none;
    }
}

@media (max-width: $breakpoint-sm-max) {
    .docs-article__main {
        padding: var(--or-space-32) var(--or-page-padding-x) var(--or-space-64);
    }
}
</style>
