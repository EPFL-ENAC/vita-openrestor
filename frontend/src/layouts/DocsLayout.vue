<template>
    <div class="docs-layout row no-wrap items-stretch">
        <side-nav class="gt-sm" :label="t('docs.navLabel')" :groups="groups" />
        <router-view class="col" />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import SideNav, { type SideNavGroup } from 'components/docs/SideNav.vue';

// The documentation: its navigation at the left, then the page. Each page draws its article
// and the list of its sections (components/docs/DocsArticle.vue).
const { t } = useI18n();
const route = useRoute();

// A link to a page is the current one on that page. A link to a section of a page, or to
// another part of the site, never is.
const groups = computed<SideNavGroup[]>(() => [
    {
        title: t('docs.group.start'),
        items: [
            {
                label: t('docs.nav.protocol'),
                to: { name: 'docs-protocol' },
                active: route.name === 'docs-protocol',
            },
            {
                label: t('docs.nav.submission'),
                to: { name: 'docs-protocol', hash: '#prepare-a-synthetic-submission' },
                active: false,
            },
        ],
    },
    {
        title: t('docs.group.tools'),
        items: [
            {
                label: t('docs.nav.apiCli'),
                to: { name: 'docs-protocol', hash: '#api-and-cli' },
                active: false,
            },
            {
                label: t('docs.nav.apiKeys'),
                to: { name: 'studio-api-keys' },
                active: false,
            },
        ],
    },
    {
        title: t('docs.group.project'),
        items: [
            {
                label: t('docs.nav.about'),
                to: { name: 'docs-about' },
                active: route.name === 'docs-about',
            },
            {
                label: t('docs.nav.privacy'),
                to: { name: 'docs-privacy' },
                active: route.name === 'docs-privacy',
            },
            {
                label: t('docs.nav.cite'),
                to: { name: 'docs-about', hash: '#contact-and-citation' },
                active: false,
            },
        ],
    },
]);
</script>
