<template>
    <nav
        class="top-nav row no-wrap items-center bg-canvas border-bottom-subtle"
        :aria-label="t('nav.primary')"
    >
        <app-brand />

        <div v-if="isDesktop" class="top-nav__links row no-wrap items-center">
            <router-link
                v-for="link in links"
                :key="link.section"
                :to="{ name: link.route }"
                class="top-nav__link plain-link row no-wrap items-center text-label-lg"
                :class="{ 'top-nav__link--active': link.section === route.meta.section }"
                :aria-current="link.section === route.meta.section ? 'page' : undefined"
            >
                {{ t(link.labelKey) }}
            </router-link>
        </div>

        <q-space />

        <form v-if="isDesktop" class="top-nav__search" role="search" @submit.prevent="search">
            <app-input
                v-model="query"
                type="search"
                icon="search"
                :placeholder="t('nav.search')"
                :aria-label="t('nav.search')"
            />
        </form>

        <div
            v-if="auth.user"
            class="top-nav__account top-nav__account--signed-in row no-wrap items-center"
        >
            <router-link
                :to="{ name: 'account', hash: '#listening-profile' }"
                class="top-nav__level plain-link row no-wrap items-center text-label-md"
                :aria-label="t('nav.listenerLevel')"
            >
                <app-icon name="headphones" :size="16" />
                <span>{{ t('nav.points', { points: auth.user.listenerPoints }) }}</span>
            </router-link>
            <language-toggle />
            <theme-toggle />
            <router-link
                :to="{ name: 'account' }"
                class="top-nav__avatar plain-link"
                :aria-label="t('nav.account')"
            >
                <user-avatar :initials="auth.user.initials" />
            </router-link>
        </div>
        <div v-else class="top-nav__account row no-wrap items-center">
            <language-toggle />
            <theme-toggle />
            <app-button
                variant="ghost"
                size="sm"
                :label="t('auth.signIn')"
                :to="{ name: 'signin', query: { mode: 'signin' } }"
            />
            <app-button
                variant="neutral"
                size="sm"
                :label="t('auth.createAccount')"
                :to="{ name: 'signin' }"
            />
        </div>

        <!-- Below the desktop width, the links move into a menu -->
        <icon-button v-if="!isDesktop" icon="menu" :label="t('nav.menu')">
            <q-menu class="top-nav-menu" anchor="bottom right" self="top right">
                <q-list>
                    <q-item
                        v-for="link in links"
                        :key="link.section"
                        v-close-popup
                        clickable
                        :to="{ name: link.route }"
                    >
                        <q-item-section class="text-label-lg">{{
                            t(link.labelKey)
                        }}</q-item-section>
                    </q-item>
                    <!-- The account page has its Sign out button in a side navigation that
                         small screens hide -->
                    <q-item v-if="auth.user" v-close-popup clickable @click="signOut">
                        <q-item-section class="text-label-lg">{{
                            t('account.signOut')
                        }}</q-item-section>
                    </q-item>
                </q-list>
            </q-menu>
        </icon-button>
    </nav>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useQuasar } from 'quasar';
import AppBrand from 'components/AppBrand.vue';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import AppInput from 'components/AppInput.vue';
import IconButton from 'components/IconButton.vue';
import UserAvatar from 'components/UserAvatar.vue';
import LanguageToggle from 'components/layout/LanguageToggle.vue';
import ThemeToggle from 'components/layout/ThemeToggle.vue';
import { useAuthStore } from 'src/stores/auth';

// Global navigation (Figma "Top nav"). Four public destinations; Studio, the private
// workspace, appears once signed in. The listener level chip opens the listening progress.
const PUBLIC_LINKS = [
    { section: 'arena', route: 'arena', labelKey: 'nav.arena' },
    { section: 'leaderboard', route: 'leaderboard', labelKey: 'nav.leaderboard' },
    { section: 'datasets', route: 'datasets', labelKey: 'nav.datasets' },
    { section: 'docs', route: 'docs-protocol', labelKey: 'nav.docs' },
] as const;
const STUDIO_LINK = { section: 'studio', route: 'studio-models', labelKey: 'nav.studio' } as const;

const { t } = useI18n();
const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const isDesktop = computed(() => $q.screen.gt.sm);
const links = computed(() =>
    auth.isAuthenticated ? [...PUBLIC_LINKS, STUDIO_LINK] : PUBLIC_LINKS,
);

// The search opens the leaderboard, filtered by the text
const query = ref('');

async function search() {
    await router.push({ name: 'leaderboard', query: { find: query.value.trim() } });
    query.value = '';
}

async function signOut() {
    await auth.signOut();
    await router.push({ name: 'home' });
}
</script>

<style scoped lang="scss">
.top-nav {
    gap: var(--or-space-32);
    height: var(--or-top-nav-height);
    padding: 0 var(--or-space-32);
    color: var(--or-text-primary);

    &__links {
        gap: var(--or-space-24);
    }

    &__link {
        height: var(--or-top-nav-height);
        // The underline of the active link covers the border of the bar
        margin-bottom: -1px;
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

    &__search {
        flex: 0 1 260px;
        min-width: 0;
    }

    &__account {
        gap: var(--or-space-8);

        &--signed-in {
            gap: var(--or-space-12);
        }
    }

    &__level {
        gap: var(--or-space-4);
        height: 32px;
        padding: 0 var(--or-space-12) 0 var(--or-space-8);
        border-radius: var(--or-radius-full);
        background: var(--or-bg-muted);
        color: var(--or-text-primary);
        white-space: nowrap;
    }

    &__avatar {
        border-radius: var(--or-radius-full);
    }
}

@media (max-width: $breakpoint-sm-max) {
    .top-nav {
        gap: var(--or-space-12);
        padding: 0 var(--or-space-16);
    }
}
</style>

<style lang="scss">
// The menu opens outside the component, so these rules cannot be scoped
.top-nav-menu {
    border: 1px solid var(--or-border-subtle);
    border-radius: var(--or-radius-md);
    background: var(--or-bg-raised);
    box-shadow: var(--or-elevation-3);
    color: var(--or-text-primary);
}
</style>
