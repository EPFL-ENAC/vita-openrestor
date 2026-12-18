<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('arena.finished.title')"
        :subtitle="t('arena.finished.text', { count })"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <template #actions>
            <app-button :label="t('arena.finished.action')" :to="{ name: 'arena' }" />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';

// "Choices recorded": closes a listening study and points to the public Arena
const props = defineProps<{
    modelValue: boolean;
    // Number of comparisons of the study
    total: number;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();

// The design writes small counts as words ("three choices")
const NUMBER_KEYS = [
    'arena.number.1',
    'arena.number.2',
    'arena.number.3',
    'arena.number.4',
    'arena.number.5',
] as const;
const count = computed(() => {
    const key = NUMBER_KEYS[props.total - 1];
    return key ? t(key) : String(props.total);
});
</script>
