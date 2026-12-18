<template>
    <q-menu class="checklist-menu" anchor="bottom right" self="top right" :offset="[0, 4]">
        <div class="checklist-menu__list column no-wrap">
            <span class="text-overline text-tertiary">{{ title }}</span>
            <app-checkbox
                v-for="item in items"
                :key="item.value"
                :model-value="modelValue.includes(item.value)"
                :label="item.label"
                @update:model-value="(checked) => toggle(item.value, checked)"
            />
        </div>
    </q-menu>
</template>

<script setup lang="ts">
import AppCheckbox from 'components/AppCheckbox.vue';

// A menu with a list of checkboxes, opened by the button that holds it: which metric columns
// show, which models show.
const props = defineProps<{
    title: string;
    items: { value: string; label: string }[];
    // Values of the checked items
    modelValue: string[];
}>();

const emit = defineEmits<{ 'update:modelValue': [values: string[]] }>();

// The answer keeps the order of the items, whatever the order of the clicks
function toggle(value: string, checked: boolean) {
    const chosen = new Set(props.modelValue);
    if (checked) {
        chosen.add(value);
    } else {
        chosen.delete(value);
    }
    emit(
        'update:modelValue',
        props.items.map((item) => item.value).filter((v) => chosen.has(v)),
    );
}
</script>

<style lang="scss">
// The menu opens outside the component, so these rules cannot be scoped
.checklist-menu {
    border: 1px solid var(--or-border-subtle);
    border-radius: var(--or-radius-md);
    background: var(--or-bg-raised);
    box-shadow: var(--or-elevation-3);
    color: var(--or-text-primary);

    &__list {
        gap: var(--or-space-12);
        padding: var(--or-space-16);
    }
}
</style>
