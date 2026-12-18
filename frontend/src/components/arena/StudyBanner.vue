<template>
    <div class="study-banner row items-center bg-inverse text-inverse">
        <app-icon name="headphones" :size="18" />
        <span class="text-label-md">{{ t('arena.study.banner.title') }}</span>
        <span class="study-banner__soft text-body-sm">{{ t('arena.study.banner.text') }}</span>
        <q-space />
        <span class="study-banner__soft text-body-sm">{{ t('arena.study.banner.noAccount') }}</span>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';

// Band under the top navigation that tells an invited listener what the page is
const { t } = useI18n();
</script>

<style scoped lang="scss">
.study-banner {
    gap: var(--or-space-12);
    padding: var(--or-space-12) var(--or-space-40);

    &__soft {
        opacity: 0.72;
    }
}

@media (max-width: $breakpoint-sm-max) {
    .study-banner {
        padding: var(--or-space-12) var(--or-space-16);
    }
}
</style>
