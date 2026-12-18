<template>
    <main class="studio-leaderboard-page page-column column no-wrap">
        <header class="column no-wrap studio-leaderboard-page__title">
            <h1 class="text-h1">{{ t('leaderboard.workspace.title') }}</h1>
            <p class="studio-leaderboard-page__lead text-body-md text-secondary">
                {{ t('leaderboard.workspace.lead') }}
            </p>
        </header>

        <leaderboard-view scope="workspace" />
    </main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LeaderboardView from 'components/leaderboard/LeaderboardView.vue';

// Studio · My leaderboard: the researcher's own model versions, private ones included,
// next to results from the public leaderboard
const { t } = useI18n();
</script>

<style scoped lang="scss">
.studio-leaderboard-page {
    gap: var(--or-space-24);
    padding-top: var(--or-space-40);
    padding-bottom: var(--or-space-64);

    &__title {
        gap: var(--or-space-8);
    }

    &__lead {
        max-width: 640px;
    }
}
</style>
