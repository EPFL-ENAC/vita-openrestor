<template>
    <main class="leaderboard-page page-column column no-wrap">
        <header class="row items-end leaderboard-page__header">
            <div class="column no-wrap leaderboard-page__title">
                <h1 class="text-h1">{{ t('leaderboard.title') }}</h1>
                <p class="leaderboard-page__lead text-body-md text-secondary">
                    {{ t('leaderboard.lead') }}
                </p>
            </div>
            <q-space />
            <segmented-switch
                size="md"
                model-value="public"
                :options="scopeOptions"
                @update:model-value="openScope"
            />
        </header>

        <leaderboard-view scope="public" />
    </main>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import SegmentedSwitch, { type SegmentOption } from 'components/SegmentedSwitch.vue';
import LeaderboardView from 'components/leaderboard/LeaderboardView.vue';
import { useLeaderboardStore } from 'src/stores/leaderboard';
import type { LeaderboardScope } from 'src/types/leaderboard';

// The public leaderboard. "My workspace" opens the workspace board, Studio · My leaderboard
// (after a sign-in, for a visitor who is signed out).
const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const board = useLeaderboardStore();

const scopeOptions = computed<SegmentOption<LeaderboardScope>[]>(() => [
    { value: 'public', label: t('leaderboard.scope.public'), icon: 'globe' },
    { value: 'workspace', label: t('leaderboard.scope.workspace'), icon: 'lock' },
]);

async function openScope(scope: LeaderboardScope) {
    if (scope === 'workspace') {
        await router.push({ name: 'studio-leaderboard' });
    }
}

// The search of the top navigation arrives as /leaderboard?find=<text>
watch(
    () => route.query.find,
    (find) => {
        const text = Array.isArray(find) ? find[0] : find;
        if (typeof text === 'string') {
            board.find = text;
        }
    },
    { immediate: true },
);
</script>

<style scoped lang="scss">
.leaderboard-page {
    gap: var(--or-space-24);
    padding-top: var(--or-space-40);
    padding-bottom: var(--or-space-64);

    &__header {
        gap: var(--or-space-16);
    }

    &__title {
        gap: var(--or-space-8);
    }

    &__lead {
        max-width: 640px;
    }
}
</style>
