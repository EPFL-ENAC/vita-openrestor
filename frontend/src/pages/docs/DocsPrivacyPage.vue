<template>
    <docs-article
        :overline="t('docs.privacy.overline')"
        :title="t('docs.privacy.title')"
        :lead="t('docs.privacy.lead')"
        :sections="sections"
    >
        <div class="docs-privacy__principles row no-wrap items-stretch">
            <div
                v-for="principle in principles"
                :key="principle.title"
                class="docs-privacy__principle col column no-wrap bg-surface rounded-lg"
            >
                <span
                    class="docs-privacy__mark rounded-full"
                    :class="{ 'docs-privacy__mark--accent': principle.accent }"
                    aria-hidden="true"
                />
                <span class="text-label-lg">{{ principle.title }}</span>
                <span class="text-body-sm text-secondary">{{ principle.text }}</span>
            </div>
        </div>

        <docs-section id="who-is-responsible" :title="t('docs.privacy.responsible.title')">
            <p class="text-body-md">{{ t('docs.privacy.responsible.text') }}</p>
            <docs-rows :rows="responsibleRows" />
        </docs-section>

        <docs-section id="what-we-keep-and-why" :title="t('docs.privacy.keep.title')">
            <docs-rows :rows="keepRows" />
        </docs-section>

        <docs-section id="who-can-see-it" :title="t('docs.privacy.see.title')">
            <ul class="docs-privacy__list column no-wrap">
                <li
                    v-for="item in seeItems"
                    :key="item"
                    class="docs-privacy__item row no-wrap items-start"
                >
                    <span class="docs-privacy__dot rounded-full" aria-hidden="true" />
                    <span class="col text-body-md">{{ item }}</span>
                </li>
            </ul>
        </docs-section>

        <docs-section id="how-long-we-keep-it" :title="t('docs.privacy.long.title')">
            <p class="text-body-md">{{ t('docs.privacy.long.text') }}</p>
            <docs-rows :rows="longRows" />
        </docs-section>

        <docs-section id="cookies" :title="t('docs.privacy.cookies.title')">
            <p class="text-body-md">{{ t('docs.privacy.cookies.text') }}</p>
        </docs-section>

        <docs-section id="your-rights" :title="t('docs.privacy.rights.title')">
            <p class="text-body-md">{{ t('docs.privacy.rights.text') }}</p>
            <arrow-link
                :label="t('docs.privacy.rights.settings')"
                :to="{ name: 'account', hash: '#data-and-account' }"
            />
        </docs-section>
    </docs-article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import ArrowLink from 'components/docs/ArrowLink.vue';
import DocsArticle from 'components/docs/DocsArticle.vue';
import DocsRows, { type DocsRow } from 'components/docs/DocsRows.vue';
import DocsSection from 'components/docs/DocsSection.vue';

const { t } = useI18n();

const sections = computed(() => [
    { id: 'who-is-responsible', label: t('docs.privacy.responsible.title') },
    { id: 'what-we-keep-and-why', label: t('docs.privacy.keep.title') },
    { id: 'who-can-see-it', label: t('docs.privacy.see.title') },
    { id: 'how-long-we-keep-it', label: t('docs.privacy.long.title') },
    { id: 'cookies', label: t('docs.privacy.cookies.title') },
    { id: 'your-rights', label: t('docs.privacy.rights.title') },
]);

// The three promises above the article. The one about private results carries the accent.
const principles = computed(() => [
    {
        title: t('docs.privacy.principle.listening.title'),
        text: t('docs.privacy.principle.listening.text'),
        accent: false,
    },
    {
        title: t('docs.privacy.principle.private.title'),
        text: t('docs.privacy.principle.private.text'),
        accent: true,
    },
    {
        title: t('docs.privacy.principle.tracking.title'),
        text: t('docs.privacy.principle.tracking.text'),
        accent: false,
    },
]);

const responsibleRows = computed<DocsRow[]>(() => [
    {
        term: t('docs.privacy.responsible.contact'),
        placeholder: t('docs.privacy.responsible.contactPlaceholder'),
    },
]);

const keepRows = computed<DocsRow[]>(() => [
    { term: t('docs.privacy.keep.account'), text: t('docs.privacy.keep.accountText') },
    { term: t('docs.privacy.keep.cards'), text: t('docs.privacy.keep.cardsText') },
    { term: t('docs.privacy.keep.votes'), text: t('docs.privacy.keep.votesText') },
    { term: t('docs.privacy.keep.links'), text: t('docs.privacy.keep.linksText') },
    { term: t('docs.privacy.keep.logs'), text: t('docs.privacy.keep.logsText') },
]);

const seeItems = computed(() => [
    t('docs.privacy.see.private'),
    t('docs.privacy.see.shared'),
    t('docs.privacy.see.published'),
    t('docs.privacy.see.votes'),
]);

const longRows = computed<DocsRow[]>(() => [
    { term: t('docs.privacy.keep.logs'), placeholder: t('docs.privacy.long.logsPlaceholder') },
    { term: t('docs.privacy.long.stored'), placeholder: t('docs.privacy.long.storedPlaceholder') },
]);
</script>

<style scoped lang="scss">
.docs-privacy {
    &__principles {
        gap: var(--or-space-12);
    }

    &__principle {
        gap: var(--or-space-4);
        min-width: 0;
        padding: var(--or-space-20);
    }

    &__mark {
        width: 24px;
        height: 4px;
        background: var(--or-text-primary);

        &--accent {
            background: var(--or-accent-default);
        }
    }

    &__list {
        gap: var(--or-space-8);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__item {
        gap: var(--or-space-12);
    }

    // Sits on the middle of the first line of the text
    &__dot {
        flex-shrink: 0;
        width: 5px;
        height: 5px;
        margin-top: var(--or-space-8);
        background: var(--or-text-tertiary);
    }
}

@media (max-width: $breakpoint-xs-max) {
    .docs-privacy__principles {
        flex-direction: column;
    }
}
</style>
