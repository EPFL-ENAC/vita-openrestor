<template>
    <app-dialog
        size="lg"
        :model-value="modelValue"
        :title="t('model.dialog.title', { name })"
        :subtitle="t('model.dialog.subtitle', { track: trackName, scope: scopeName })"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <model-metric-groups :groups="groups" />
        <p class="text-body-sm text-tertiary">{{ t('model.metrics.legend') }}</p>

        <template #actions>
            <app-button
                icon="download"
                :label="t('model.metrics.download')"
                @click="notice.preview()"
            />
            <app-button v-close-popup variant="neutral" :label="t('model.dialog.close')" />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import ModelMetricGroups from 'components/model/ModelMetricGroups.vue';
import { useNotice } from 'src/composables/useNotice';
import type { ModelMetricGroup } from 'src/types/models';

// "All metrics": the full metric report of one model version for one degradation class.
// The preview has no report file, so "Download JSON" says that it is not available.
defineProps<{
    modelValue: boolean;
    // Name and version of the model: Harmonia v2.0
    name: string;
    trackName: string;
    scopeName: string;
    groups: ModelMetricGroup[];
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const notice = useNotice();
</script>
