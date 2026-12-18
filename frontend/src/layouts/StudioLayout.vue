<template>
    <div class="column no-wrap">
        <nav
            class="studio-nav row no-wrap items-end bg-surface border-bottom-subtle"
            :aria-label="t('studio.nav.label')"
        >
            <app-tab
                v-for="tab in TABS"
                :key="tab.route"
                :label="t(tab.labelKey)"
                :to="{ name: tab.route }"
                :active="route.name === tab.route"
            />
            <q-space />
            <div
                v-if="isDesktop && auth.user"
                class="studio-nav__owner row no-wrap items-center text-body-sm text-secondary"
            >
                <app-icon name="lock" :size="16" />
                <span>
                    {{ t('studio.nav.private') }}
                    <span class="studio-nav__bullet" aria-hidden="true">•</span>
                    {{
                        t('studio.nav.owner', {
                            name: auth.user.name,
                            affiliation: auth.user.affiliation,
                        })
                    }}
                </span>
            </div>
        </nav>

        <router-view class="col-grow" />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useQuasar } from 'quasar';
import AppIcon from 'components/AppIcon.vue';
import AppTab from 'components/AppTab.vue';
import { useAuthStore } from 'src/stores/auth';

// The private workspace: a second navigation bar under the top navigation, then the page
const TABS = [
    { route: 'studio-models', labelKey: 'studio.nav.models' },
    { route: 'studio-leaderboard', labelKey: 'studio.nav.leaderboard' },
    { route: 'studio-studies', labelKey: 'studio.nav.studies' },
    { route: 'studio-api-keys', labelKey: 'studio.nav.apiKeys' },
] as const;

const { t } = useI18n();
const $q = useQuasar();
const route = useRoute();
const auth = useAuthStore();

const isDesktop = computed(() => $q.screen.gt.sm);
</script>

<style scoped lang="scss">
.studio-nav {
    gap: var(--or-space-24);
    padding: var(--or-space-4) var(--or-page-padding-x) 0;
    overflow-x: auto;

    &__owner {
        gap: var(--or-space-8);
        height: 44px;
        white-space: nowrap;
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }
}
</style>
