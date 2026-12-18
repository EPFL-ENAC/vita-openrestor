<template>
    <div class="home-hero column no-wrap">
        <h1 class="text-display-xl">{{ t('home.hero.title') }}</h1>
        <div class="row items-end home-hero__row">
            <p class="home-hero__lead text-body-lg text-secondary">{{ t('home.hero.lead') }}</p>
            <q-space />
            <div class="row no-wrap items-center home-hero__actions">
                <app-button
                    variant="primary"
                    icon="play"
                    :label="t('home.startListening')"
                    :to="{ name: 'arena' }"
                />
                <app-button :label="t('home.hero.exploreDatasets')" :to="{ name: 'datasets' }" />
                <app-button
                    icon="upload"
                    :label="t('home.hero.submitModel')"
                    :to="{ name: 'signin' }"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';

// Title, one paragraph on the benchmark, and the three ways in
const { t } = useI18n();
</script>

<style scoped lang="scss">
.home-hero {
    gap: var(--or-space-20);

    &__row {
        gap: var(--or-space-24);
    }

    &__lead {
        max-width: 560px;
    }

    &__actions {
        gap: var(--or-space-12);
    }
}
</style>
