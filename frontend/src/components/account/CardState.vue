<template>
    <div class="card-state row items-center border-top-subtle text-body-sm text-secondary">
        <span class="col">{{ message }}</span>
        <app-button v-if="retry" size="sm" :label="t('account.retry')" @click="emit('retry')" />
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';

// One line in place of the rows of a card: loading, nothing to show, or a failed load
// (then with a button to try again)
withDefaults(
    defineProps<{
        message: string;
        retry?: boolean;
    }>(),
    { retry: false },
);

const emit = defineEmits<{ retry: [] }>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.card-state {
    gap: var(--or-space-12);
    padding: var(--or-space-12) 0;
}
</style>
