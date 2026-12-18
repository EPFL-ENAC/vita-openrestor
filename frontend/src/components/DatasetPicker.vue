<template>
    <div
        class="dataset-picker row items-center"
        role="group"
        :aria-label="t('datasetPicker.label')"
    >
        <dataset-chip
            v-for="dataset in DATASETS"
            :key="dataset.id"
            :label="dataset.name"
            :tone="dataset.tone"
            :selected="dataset.id === modelValue"
            @click="emit('update:modelValue', dataset.id)"
        />
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import DatasetChip from 'components/DatasetChip.vue';
import { DATASETS, type DatasetId } from 'src/constants/datasets';

// The row of three dataset chips that chooses which benchmark a page shows
defineProps<{
    modelValue: DatasetId;
}>();

const emit = defineEmits<{ 'update:modelValue': [id: DatasetId] }>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.dataset-picker {
    gap: var(--or-space-8);
}
</style>
