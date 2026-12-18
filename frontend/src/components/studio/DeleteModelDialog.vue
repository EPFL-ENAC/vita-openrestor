<template>
    <app-dialog
        size="sm"
        :model-value="modelValue"
        :title="t('studio.delete.title', { model: label })"
        :subtitle="t('studio.delete.text')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <template #actions>
            <app-button v-close-popup variant="ghost" :label="t('studio.cancel')" />
            <app-button
                variant="danger"
                icon="trash"
                :label="t('studio.action.delete')"
                :loading="deleting"
                @click="remove"
            />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import { useStudioStore } from 'src/stores/studio';
import type { StudioModel } from 'src/types/studio';

// "Delete": asks before a model card, its audio and its metrics go. It cannot be undone.
const props = defineProps<{
    modelValue: boolean;
    model: StudioModel;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const store = useStudioStore();

const deleting = ref(false);

const label = computed(() => `${props.model.name} ${props.model.version}`);

async function remove() {
    deleting.value = true;
    try {
        await store.deleteModel(props.model.id);
        emit('update:modelValue', false);
    } finally {
        deleting.value = false;
    }
}
</script>
