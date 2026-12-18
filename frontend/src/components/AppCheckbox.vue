<template>
    <label class="app-checkbox row inline no-wrap" :class="alignClass">
        <input
            type="checkbox"
            class="app-checkbox__input"
            :checked="modelValue"
            :aria-label="label ? undefined : ariaLabel"
            @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
        />
        <span class="app-checkbox__box row items-center justify-center" aria-hidden="true">
            <app-icon v-if="modelValue" name="check" :size="14" />
        </span>
        <span v-if="label || $slots.default" class="app-checkbox__label" :class="textClass">
            <slot>{{ label }}</slot>
        </span>
    </label>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AppIcon from 'components/AppIcon.vue';

// Multi-select options and consent (Figma "Checkbox"). The label is the `label` prop or the
// default slot (a longer text with links).
const props = withDefaults(
    defineProps<{
        modelValue: boolean;
        label?: string | undefined;
        // Accessible name when the checkbox shows no text of its own
        ariaLabel?: string | undefined;
        // sm: the small secondary text of a consent line
        size?: 'md' | 'sm';
    }>(),
    { label: undefined, ariaLabel: undefined, size: 'md' },
);

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const textClass = computed(() =>
    props.size === 'md' ? 'text-body-md' : 'text-body-sm text-secondary',
);
// A one-line label centers on the box; a consent text starts at its top
const alignClass = computed(() => (props.size === 'md' ? 'items-center' : 'items-start'));
</script>

<style scoped lang="scss">
.app-checkbox {
    position: relative;
    gap: var(--or-space-8);
    color: var(--or-text-primary);
    cursor: pointer;

    // The native input stays for the keyboard and screen readers, on top of the drawn box
    &__input {
        position: absolute;
        top: 0;
        left: 0;
        width: 18px;
        height: 18px;
        margin: 0;
        opacity: 0;
        cursor: pointer;
    }

    &__box {
        flex-shrink: 0;
        width: 18px;
        height: 18px;
        border: 1.5px solid var(--or-border-strong);
        border-radius: var(--or-radius-sm);
        background: var(--or-bg-canvas);
        color: var(--or-text-on-accent);
    }

    &__input:checked + &__box {
        border-color: var(--or-accent-default);
        background: var(--or-accent-default);
    }

    &__input:focus-visible + &__box {
        outline: 2px solid var(--or-border-focus);
        outline-offset: 2px;
    }

    &__label {
        min-width: 0;
    }
}
</style>
