<template>
    <div class="studio-load column no-wrap items-start" role="status">
        <template v-if="store.failed">
            <p class="text-body-md text-status-danger">{{ t('studio.error') }}</p>
            <app-button size="sm" :label="t('studio.retry')" @click="store.load()" />
        </template>
        <p v-else class="text-body-md text-secondary">{{ t('studio.loading') }}</p>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { useStudioStore } from 'src/stores/studio';

// Shown in place of the content of a Studio page while the Studio loads, and when the load
// failed, with a button to try again.
const { t } = useI18n();
const store = useStudioStore();
</script>

<style scoped lang="scss">
.studio-load {
    gap: var(--or-space-12);
    padding: var(--or-space-24) 0;
}
</style>
