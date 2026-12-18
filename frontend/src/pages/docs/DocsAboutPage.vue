<template>
    <docs-article
        :overline="t('docs.about.overline')"
        :title="t('docs.about.title')"
        :lead="t('docs.about.lead')"
        :sections="sections"
    >
        <docs-section id="what-you-can-do-here" :title="t('docs.about.what.title')">
            <docs-rows :rows="whatRows" />
        </docs-section>

        <docs-section id="who-makes-it" :title="t('docs.about.who.title')">
            <p class="text-body-md">{{ t('docs.about.who.text') }}</p>
            <docs-rows :rows="whoRows" />
        </docs-section>

        <docs-section id="who-funds-it" :title="t('docs.about.funds.title')">
            <div class="docs-about__funder row items-center">
                <span class="text-body-md">{{ t('docs.about.funds.fundedBy') }}</span>
                <placeholder-chip :label="t('docs.about.funds.placeholder')" />
            </div>
            <p class="text-body-md">{{ t('docs.about.funds.text') }}</p>
        </docs-section>

        <docs-section id="data-and-licences" :title="t('docs.about.data.title')">
            <p class="text-body-md">{{ t('docs.about.data.sources') }}</p>
            <p class="text-body-md">{{ t('docs.about.data.publish') }}</p>
        </docs-section>

        <docs-section id="contact-and-citation" :title="t('docs.about.contact.title')">
            <docs-rows :rows="contactRows" />
            <code-block :code="CITATION" />
            <info-note :title="t('docs.about.preview.title')">
                {{ t('docs.about.preview.text') }}
            </info-note>
        </docs-section>
    </docs-article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import CodeBlock from 'components/CodeBlock.vue';
import InfoNote from 'components/InfoNote.vue';
import DocsArticle from 'components/docs/DocsArticle.vue';
import DocsRows, { type DocsRow } from 'components/docs/DocsRows.vue';
import DocsSection from 'components/docs/DocsSection.vue';
import PlaceholderChip from 'components/docs/PlaceholderChip.vue';

// The BibTeX entry is code: the same in every language
const CITATION = [
    '@misc{openrestor2026,',
    '  title  = {OpenRestor: an open benchmark for music restoration},',
    '  author = {{VITA laboratory, EPFL}},',
    '  year   = {2026},',
    '  note   = {Website, version 1.0 of the datasets}',
    '}',
].join('\n');

const { t } = useI18n();

const sections = computed(() => [
    { id: 'what-you-can-do-here', label: t('docs.about.what.title') },
    { id: 'who-makes-it', label: t('docs.about.who.title') },
    { id: 'who-funds-it', label: t('docs.about.funds.title') },
    { id: 'data-and-licences', label: t('docs.about.data.title') },
    { id: 'contact-and-citation', label: t('docs.about.contact.title') },
]);

// The first column names the parts of the site, as the top navigation does
const whatRows = computed<DocsRow[]>(() => [
    { term: t('nav.arena'), text: t('docs.about.what.arena') },
    { term: t('nav.leaderboard'), text: t('docs.about.what.leaderboard') },
    { term: t('nav.datasets'), text: t('docs.about.what.datasets') },
    { term: t('nav.studio'), text: t('docs.about.what.studio') },
]);

const whoRows = computed<DocsRow[]>(() => [
    { term: t('docs.about.who.laboratory'), text: t('docs.about.who.laboratoryText') },
    { term: t('docs.about.who.team'), placeholder: t('docs.about.who.teamPlaceholder') },
    { term: t('docs.about.who.thanks'), text: t('docs.about.who.thanksText') },
]);

const contactRows = computed<DocsRow[]>(() => [
    { term: t('footer.contact'), placeholder: t('docs.about.contact.placeholder') },
    { term: t('docs.nav.cite'), text: t('docs.about.contact.citeText') },
]);
</script>

<style scoped lang="scss">
.docs-about__funder {
    gap: var(--or-space-8);
}
</style>
