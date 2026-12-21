<template>
    <div class="docs-layout column no-wrap">
        <!-- Small screens have no room for the side navigation: the links go on one row -->
        <side-nav class="lt-md" compact :label="t('docs.navLabel')" :groups="groups" />
        <div class="row no-wrap items-stretch col-grow">
            <side-nav class="gt-sm" :label="t('docs.navLabel')" :groups="groups" />
            <router-view class="col" />
        </div>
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

// The navigation lists pages only, so every link opens a page and one link is the current
// page. The sections of a page are in its "On this page" list.
const groups = computed<SideNavGroup[]>(() => [
    {
        title: t('docs.group.start'),
        items: [
            {
                label: t('docs.nav.protocol'),
                to: { name: 'docs-protocol' },
                active: route.name === 'docs-protocol',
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
        ],
    },
]);
</script>
