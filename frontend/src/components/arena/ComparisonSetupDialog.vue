<template>
    <app-dialog
        :model-value="modelValue"
        :title="t('arena.setupDialog.title')"
        :subtitle="t('arena.setupDialog.subtitle')"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <div class="column no-wrap">
            <div
                v-for="option in OPTIONS"
                :key="option"
                class="setup-option row no-wrap items-center border-top-subtle"
            >
                <div class="setup-option__text col column no-wrap">
                    <span class="text-label-md">{{ t(`arena.setupDialog.${option}.title`) }}</span>
                    <span class="text-body-sm text-secondary">
                        {{ t(`arena.setupDialog.${option}.text`) }}
                    </span>
                </div>
                <app-toggle
                    :model-value="arena.setup[option]"
                    :label="t(`arena.setupDialog.${option}.title`)"
                    hide-label
                    :disabled="arena.isLocked(option)"
                    @update:model-value="(value) => arena.setOption(option, value)"
                />
            </div>
        </div>

        <p class="text-body-sm text-tertiary">{{ t('arena.setupDialog.note') }}</p>

        <template #actions>
            <app-button v-close-popup variant="neutral" :label="t('arena.setupDialog.done')" />
        </template>
    </app-dialog>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppDialog from 'components/AppDialog.vue';
import AppToggle from 'components/AppToggle.vue';
import { useArenaStore } from 'src/stores/arena';

// "Comparison setup": what listeners can hear, and how they can answer
const OPTIONS = ['playInput', 'allowTie', 'shortListen'] as const;

defineProps<{
    modelValue: boolean;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const arena = useArenaStore();
</script>

<style scoped lang="scss">
.setup-option {
    gap: var(--or-space-16);
    padding: var(--or-space-12) 0;

    &__text {
        gap: var(--or-space-2);
        min-width: 0;
    }
}
</style>
