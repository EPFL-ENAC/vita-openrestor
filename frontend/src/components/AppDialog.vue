<template>
    <q-dialog
        :model-value="modelValue"
        @update:model-value="(value) => emit('update:modelValue', value)"
    >
        <!-- The root is a div: Quasar gives pointer events back only to a div child of the dialog -->
        <div
            class="app-dialog column no-wrap bg-raised border-subtle rounded-xl elevation-3"
            :class="`app-dialog--${size}`"
        >
            <div class="app-dialog__header row no-wrap items-start">
                <div class="col column no-wrap app-dialog__heading">
                    <h2 class="text-h3">{{ title }}</h2>
                    <p v-if="subtitle" class="text-body-sm text-secondary">{{ subtitle }}</p>
                </div>
                <button
                    v-close-popup
                    type="button"
                    class="app-dialog__close plain-button"
                    :aria-label="t('dialog.close')"
                >
                    <app-icon name="x" :size="20" />
                </button>
            </div>

            <slot />

            <div v-if="$slots.actions" class="app-dialog__actions row items-center justify-end">
                <slot name="actions" />
            </div>
        </div>
    </q-dialog>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';

// The frame of every dialog: title, one line of explanation, a cross to close, the content
// (default slot) and the buttons (slot "actions", right-aligned).
withDefaults(
    defineProps<{
        modelValue: boolean;
        title: string;
        subtitle?: string | undefined;
        // sm: confirmations (440 px). md: forms (500 px). lg: wide tables (1040 px).
        size?: 'sm' | 'md' | 'lg';
    }>(),
    { subtitle: undefined, size: 'md' },
);

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.app-dialog {
    gap: var(--or-space-20);
    width: 500px;
    max-width: calc(100vw - var(--or-space-32));
    padding: var(--or-space-24);
    color: var(--or-text-primary);

    &--sm {
        width: 440px;
    }

    &--lg {
        width: 1040px;
    }

    &__header {
        gap: var(--or-space-12);
    }

    &__heading {
        gap: var(--or-space-4);
        min-width: 0;
    }

    &__close {
        flex-shrink: 0;
        height: 20px;
        color: var(--or-text-primary);
    }

    &__actions {
        gap: var(--or-space-8);
        padding-top: var(--or-space-4);
    }
}
</style>
