<template>
    <main class="home-page column no-wrap">
        <div class="home-page__column column no-wrap">
            <home-hero class="home-page__hero" />

            <try-round-card v-if="content" :round="content.round" />
            <div v-else-if="error" class="home-page__state column items-start" role="alert">
                <span class="text-label-lg">{{ t('home.state.error') }}</span>
                <span class="text-body-sm text-secondary">{{ error }}</span>
                <app-button size="sm" :label="t('leaderboard.state.retry')" @click="load" />
            </div>
            <p v-else class="home-page__state text-body-md text-secondary" role="status">
                {{ t('home.state.loading') }}
            </p>
        </div>

        <div class="home-page__column column no-wrap home-page__below">
            <home-stats v-if="content" :stats="content.stats" />
            <home-take-part class="home-page__take-part" />
            <home-leaderboard class="home-page__leaderboard" />
        </div>
    </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import HomeHero from 'components/home/HomeHero.vue';
import HomeLeaderboard from 'components/home/HomeLeaderboard.vue';
import HomeStats from 'components/home/HomeStats.vue';
import HomeTakePart from 'components/home/HomeTakePart.vue';
import TryRoundCard from 'components/home/TryRoundCard.vue';
import { fetchHome } from 'src/api/home';
import type { HomeContent } from 'src/types/home';

// The home page: what OpenRestor is, one round to try, the benchmark in numbers, the two ways
// to take part, and the top of the leaderboard
const { t } = useI18n();

const content = ref<HomeContent | null>(null);
const error = ref<string | null>(null);

async function load() {
    error.value = null;
    try {
        content.value = await fetchHome();
    } catch (e: unknown) {
        error.value = e instanceof Error ? e.message : String(e);
    }
}

onMounted(load);
</script>

<style scoped lang="scss">
.home-page {
    // The design keeps the content 1200 px wide, 120 px from the edges of a 1440 px window
    &__column {
        width: 100%;
        max-width: calc(1200px + 2 * var(--or-page-padding-x));
        margin: 0 auto;
        padding: 0 var(--or-page-padding-x);
    }

    &__column:first-child {
        gap: var(--or-space-48);
        padding-top: var(--or-space-64);
        padding-bottom: var(--or-space-48);
    }

    &__below {
        padding-bottom: var(--or-space-96);
    }

    &__take-part,
    &__leaderboard {
        padding-top: var(--or-space-80);
    }

    &__state {
        gap: var(--or-space-8);
        padding: var(--or-space-32) 0;
    }
}
</style>
