<template>
    <div class="account-page row no-wrap items-stretch">
        <side-nav
            class="gt-sm"
            :label="t('account.nav.label')"
            :groups="navGroups"
            @select="onNavSelect"
        >
            <div class="account-page__signout row">
                <app-button size="sm" :label="t('account.signOut')" @click="signOut" />
            </div>
        </side-nav>

        <div class="col account-page__content">
            <div class="account-page__column column no-wrap">
                <div class="account-page__heading column no-wrap">
                    <h1 class="text-h1">{{ t('account.title') }}</h1>
                    <p class="text-body-md text-secondary">{{ t('account.subtitle') }}</p>
                </div>

                <profile-card v-if="auth.user" :user="auth.user" @preview="notice.preview()" />

                <listening-card :profile="account.data?.listening ?? null">
                    <card-state :message="stateMessage" :retry="failed" @retry="account.load()" />
                </listening-card>

                <shared-links-card
                    :links="account.data?.sharedLinks ?? null"
                    @revoke="(id) => account.revokeLink(id)"
                >
                    <card-state :message="stateMessage" :retry="failed" @retry="account.load()" />
                </shared-links-card>

                <api-keys-card
                    :keys="account.data?.apiKeys ?? null"
                    @revoke="(id) => account.revokeKey(id)"
                    @generate="account.generateKey()"
                >
                    <card-state :message="stateMessage" :retry="failed" @retry="account.load()" />
                </api-keys-card>

                <data-card
                    :published-models="account.data?.publishedModels ?? null"
                    @preview="notice.preview()"
                    @unpublish="unpublish"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import ApiKeysCard from 'components/account/ApiKeysCard.vue';
import CardState from 'components/account/CardState.vue';
import DataCard from 'components/account/DataCard.vue';
import ListeningCard from 'components/account/ListeningCard.vue';
import ProfileCard from 'components/account/ProfileCard.vue';
import SharedLinksCard from 'components/account/SharedLinksCard.vue';
import SideNav, { type SideNavGroup, type SideNavItem } from 'components/docs/SideNav.vue';
import { scrollToSection, useScrollSpy } from 'components/docs/useScrollSpy';
import { useNotice } from 'src/composables/useNotice';
import { useAccountStore } from 'src/stores/account';
import { useAuthStore } from 'src/stores/auth';
import type { PublishedModel } from 'src/types/account';

// The sections of the page, in order. Each id is the id of a card and a link target.
const SECTIONS = [
    { id: 'profile-and-access', labelKey: 'account.profile.title' },
    { id: 'listening-profile', labelKey: 'account.listening.title' },
    { id: 'shared-links', labelKey: 'account.links.title' },
    { id: 'api-keys', labelKey: 'account.keys.title' },
    { id: 'data-and-account', labelKey: 'account.data.title' },
] as const;

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const account = useAccountStore();
const notice = useNotice();

const { activeId } = useScrollSpy(() => SECTIONS.map((section) => section.id));

const navGroups = computed<SideNavGroup[]>(() => [
    {
        title: t('account.nav.title'),
        items: SECTIONS.map((section) => ({
            label: t(section.labelKey),
            to: { hash: `#${section.id}` },
            active: section.id === activeId.value,
        })),
    },
]);

const failed = computed(() => account.error !== null);
// What the three data cards show while they have no data
const stateMessage = computed(() => (failed.value ? t('account.error') : t('account.loading')));

// The router scrolls to a new hash. A second click on the same entry changes no route, so
// it scrolls here.
function onNavSelect(item: SideNavItem) {
    const hash = typeof item.to === 'object' && 'hash' in item.to ? item.to.hash : undefined;
    if (hash && hash === route.hash) {
        scrollToSection(hash.slice(1));
    }
}

async function signOut() {
    await auth.signOut();
    await router.push({ name: 'home' });
}

async function unpublish(model: PublishedModel) {
    await account.unpublish(model);
    notice.show(t('account.data.unpublish.done', { name: model.label }));
}

// The cards grow when the data arrives, so a link to a section scrolls again after the load
onMounted(async () => {
    await account.load();
    if (route.hash) {
        await nextTick();
        scrollToSection(route.hash.slice(1));
    }
});
</script>

<style scoped lang="scss">
.account-page {
    min-width: 0;

    &__signout {
        padding: 0 var(--or-space-12);
    }

    &__content {
        min-width: 0;
        padding: var(--or-space-48) var(--or-space-32) var(--or-space-96) var(--or-space-64);
    }

    &__column {
        gap: var(--or-space-24);
        max-width: 880px;
    }

    &__heading {
        gap: var(--or-space-8);
    }
}

@media (max-width: $breakpoint-sm-max) {
    .account-page__content {
        padding: var(--or-space-32) var(--or-page-padding-x) var(--or-space-64);
    }
}
</style>
