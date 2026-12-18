<template>
    <router-link
        :to="{ name: 'home' }"
        class="app-brand plain-link row inline no-wrap items-center"
    >
        <img :src="logoMark" alt="" width="32" height="32" class="app-brand__mark" />
        <span class="text-h4 text-no-wrap">{{ t('appTitle') }}</span>
    </router-link>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import logoMark from 'assets/brand/logo-mark.svg';

// The OpenRestor mark and name, as a link to the home page. The mark is the red rounded
// square with the five bars cut out of it, so the bars show what is behind the mark.
const { t } = useI18n();
</script>

<style scoped lang="scss">
.app-brand {
    flex-shrink: 0;
    gap: var(--or-space-8);
    color: var(--or-text-primary);

    &__mark {
        display: block;
    }
}
</style>
