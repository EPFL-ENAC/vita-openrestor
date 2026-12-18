<template>
    <label class="app-field column no-wrap">
        <span v-if="label" class="text-label-md text-secondary">{{ label }}</span>
        <q-input
            outlined
            dense
            hide-bottom-space
            class="app-field__control text-body-md"
            :model-value="modelValue"
            :type="type"
            :placeholder="placeholder"
            :aria-label="label ? undefined : ariaLabel"
            @update:model-value="(value) => emit('update:modelValue', String(value ?? ''))"
        >
            <template v-if="icon" #prepend>
                <app-icon :name="icon" :size="18" />
            </template>
        </q-input>
    </label>
</template>

<script setup lang="ts">
import AppIcon from 'components/AppIcon.vue';
import type { IconName } from 'src/constants/icons';

// Text and search fields (Figma "Input"). The label sits above the field; leave it out only
// when a visible heading already names the field, and then give `ariaLabel`.
withDefaults(
    defineProps<{
        modelValue: string;
        label?: string | undefined;
        ariaLabel?: string | undefined;
        placeholder?: string | undefined;
        type?: 'text' | 'email' | 'password' | 'search' | 'url';
        // Icon at the start of the field (the search fields)
        icon?: IconName | undefined;
    }>(),
    {
        label: undefined,
        ariaLabel: undefined,
        placeholder: undefined,
        type: 'text',
        icon: undefined,
    },
);

const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
</script>

<style lang="scss">
// Shared by AppInput and AppSelect: Quasar's outlined dense field with the design's colors.
// Not scoped, because both components use it and the rules reach inside Quasar's field.
.app-field {
    gap: var(--or-space-4);
    min-width: 0;

    &__control {
        .q-field__control {
            height: 40px;
            min-height: 40px;
            padding: 0 var(--or-space-12);
            border-radius: var(--or-radius-md);
            background: var(--or-bg-canvas);
            color: var(--or-border-focus);

            &:before {
                border-color: var(--or-border-default);
            }

            &:hover:before {
                border-color: var(--or-border-strong);
            }
        }

        &.q-field--focused .q-field__control:after {
            border-color: var(--or-border-focus);
        }

        .q-field__native,
        .q-field__input {
            padding: 0;
            color: var(--or-text-primary);
            font-size: inherit;
            line-height: inherit;
            letter-spacing: inherit;

            &::placeholder {
                color: var(--or-text-tertiary);
                opacity: 1;
            }
        }

        .q-field__marginal {
            height: 40px;
            color: var(--or-text-primary);
        }

        .q-field__prepend {
            padding-right: var(--or-space-8);
        }

        .q-field__append {
            padding-left: var(--or-space-8);
        }
    }
}
</style>
