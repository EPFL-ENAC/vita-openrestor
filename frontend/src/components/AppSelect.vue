<template>
    <label class="app-field column no-wrap">
        <span v-if="label" class="text-label-md text-secondary">{{ label }}</span>
        <q-select
            outlined
            dense
            options-dense
            emit-value
            map-options
            hide-bottom-space
            hide-dropdown-icon
            class="app-field__control text-body-md"
            popup-content-class="app-select-menu"
            :model-value="modelValue"
            :options="options"
            :aria-label="label ? undefined : ariaLabel"
            @update:model-value="(value: T) => emit('update:modelValue', value)"
        >
            <template #append>
                <app-icon name="chevron-down" :size="18" />
            </template>
        </q-select>
    </label>
</template>

<script setup lang="ts" generic="T extends string">
import AppIcon from 'components/AppIcon.vue';

// Select field (Figma "Input", type Select). Same look as AppInput, see its styles.
export interface SelectOption<V extends string> {
    value: V;
    label: string;
}

withDefaults(
    defineProps<{
        modelValue: T;
        options: SelectOption<T>[];
        label?: string | undefined;
        ariaLabel?: string | undefined;
    }>(),
    { label: undefined, ariaLabel: undefined },
);

const emit = defineEmits<{ 'update:modelValue': [value: T] }>();
</script>

<style lang="scss">
// The menu opens outside the component, so these rules cannot be scoped
.app-select-menu {
    border: 1px solid var(--or-border-subtle);
    border-radius: var(--or-radius-md);
    background: var(--or-bg-raised);
    box-shadow: var(--or-elevation-3);
    color: var(--or-text-primary);

    .q-item {
        min-height: 36px;
    }

    .q-item--active {
        color: var(--or-text-primary);
        font-weight: 600;
    }
}
</style>
