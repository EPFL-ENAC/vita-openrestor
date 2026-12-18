<template>
    <div class="not-found page-column column items-center justify-center text-center">
        <span class="text-overline text-accent">{{ t('notFound.code') }}</span>
        <h1 class="text-h1">{{ t('notFound.title') }}</h1>
        <p class="text-body-lg text-secondary">{{ t('notFound.message') }}</p>
        <app-button variant="neutral" :label="t('notFound.home')" :to="{ name: 'home' }" />
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';

const { t } = useI18n();
</script>

<style scoped lang="scss">
.not-found {
    gap: var(--or-space-16);
    padding-top: var(--or-space-96);
    padding-bottom: var(--or-space-96);
}
</style>
