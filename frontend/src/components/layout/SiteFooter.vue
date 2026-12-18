<template>
    <footer class="site-footer column no-wrap bg-surface border-top-subtle">
        <div class="site-footer__columns row items-start">
            <div class="site-footer__about column no-wrap">
                <app-brand />
                <p class="text-body-md text-secondary">{{ t('footer.tagline') }}</p>
                <p class="text-body-sm text-tertiary">{{ t('footer.byline') }}</p>
            </div>

            <q-space />

            <nav
                v-for="column in COLUMNS"
                :key="column.titleKey"
                class="site-footer__column column no-wrap"
                :aria-label="t(column.titleKey)"
            >
                <span class="text-overline text-tertiary">{{ t(column.titleKey) }}</span>
                <router-link
                    v-for="link in column.links"
                    :key="link.labelKey"
                    :to="link.to"
                    class="site-footer__link plain-link text-body-md text-secondary"
                >
                    {{ t(link.labelKey) }}
                </router-link>
            </nav>
        </div>

        <div
            class="site-footer__legal row items-center justify-between border-top-subtle text-body-sm text-tertiary"
        >
            <span>
                {{ t('footer.copyright') }}
                <span class="site-footer__bullet" aria-hidden="true">•</span>
                {{ t('footer.datasetsVersion') }}
            </span>
            <span>{{ t('footer.preview') }}</span>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppBrand from 'components/AppBrand.vue';

// Site footer with the project byline and the About, Privacy and citation links (Figma "Footer")
const COLUMNS = [
    {
        titleKey: 'footer.benchmark',
        links: [
            { labelKey: 'nav.arena', to: { name: 'arena' } },
            { labelKey: 'nav.leaderboard', to: { name: 'leaderboard' } },
            { labelKey: 'nav.datasets', to: { name: 'datasets' } },
        ],
    },
    {
        titleKey: 'nav.docs',
        links: [
            { labelKey: 'docs.nav.protocol', to: { name: 'docs-protocol' } },
            { labelKey: 'docs.nav.apiCli', to: { name: 'docs-protocol', hash: '#api-and-cli' } },
            {
                labelKey: 'docs.nav.cite',
                to: { name: 'docs-about', hash: '#contact-and-citation' },
            },
        ],
    },
    {
        titleKey: 'footer.project',
        links: [
            { labelKey: 'docs.nav.about', to: { name: 'docs-about' } },
            { labelKey: 'docs.nav.privacy', to: { name: 'docs-privacy' } },
            {
                labelKey: 'footer.contact',
                to: { name: 'docs-about', hash: '#contact-and-citation' },
            },
        ],
    },
] as const;

const { t } = useI18n();
</script>

<style scoped lang="scss">
.site-footer {
    gap: var(--or-space-32);
    padding: var(--or-space-48) var(--or-space-32) var(--or-space-32);

    &__columns {
        gap: var(--or-space-48);
    }

    &__about {
        gap: var(--or-space-12);
        width: 360px;
        max-width: 100%;

        p {
            max-width: 340px;
        }
    }

    &__column {
        gap: var(--or-space-8);
        width: 180px;
        white-space: nowrap;
    }

    &__link:hover {
        color: var(--or-text-primary) !important;
    }

    &__legal {
        gap: var(--or-space-8);
        padding-top: var(--or-space-20);
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }
}
</style>
