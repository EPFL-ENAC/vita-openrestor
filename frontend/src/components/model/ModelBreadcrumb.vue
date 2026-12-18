<template>
    <nav
        class="model-breadcrumb row items-center text-body-sm"
        :aria-label="t('model.breadcrumb.label')"
    >
        <router-link
            :to="{ name: 'leaderboard' }"
            class="model-breadcrumb__link plain-link text-secondary"
        >
            {{ t('model.breadcrumb.leaderboard') }}
        </router-link>
        <app-icon name="chevron-right" :size="14" class="text-tertiary" />
        <router-link
            :to="{ name: 'leaderboard' }"
            class="model-breadcrumb__link plain-link text-secondary"
        >
            {{ trackName }}
        </router-link>
        <app-icon name="chevron-right" :size="14" class="text-tertiary" />
        <span aria-current="page">{{ current }}</span>
    </nav>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';

// Leaderboard > track > model version. Both links open the leaderboard.
defineProps<{
    trackName: string;
    // Name and version of the model, the page itself
    current: string;
}>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.model-breadcrumb {
    gap: var(--or-space-8);

    &__link:hover {
        color: var(--or-text-primary) !important;
    }
}
</style>
