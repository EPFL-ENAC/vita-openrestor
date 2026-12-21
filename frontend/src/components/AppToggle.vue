<template>
    <button
        type="button"
        role="switch"
        class="app-toggle plain-button row inline no-wrap items-center"
        :class="{ 'app-toggle--on': modelValue }"
        :aria-checked="modelValue"
        :aria-label="label && hideLabel ? label : undefined"
        @click="emit('update:modelValue', !modelValue)"
    >
        <span class="app-toggle__track" aria-hidden="true">
            <span class="app-toggle__knob" />
        </span>
        <span v-if="label && !hideLabel" class="text-label-md">{{ label }}</span>
    </button>
</template>

<script setup lang="ts">
// Immediate on/off setting, such as "Loudness matched" or "Latest version only" (Figma "Toggle").
// The native `disabled` attribute passes through to the button.
withDefaults(
    defineProps<{
        modelValue: boolean;
        label?: string | undefined;
        // Keeps the label for screen readers only (the row already shows a text next to it)
        hideLabel?: boolean;
    }>(),
    { label: undefined, hideLabel: false },
);

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();
</script>

<style scoped lang="scss">
.app-toggle {
    flex-shrink: 0;
    gap: var(--or-space-8);
    color: var(--or-text-primary);

    &:disabled {
        cursor: not-allowed;
        color: var(--or-text-disabled);
    }

    &__track {
        position: relative;
        flex-shrink: 0;
        width: 36px;
        height: 20px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-hover);
        transition: background 0.15s;
    }

    &__knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 16px;
        height: 16px;
        border-radius: var(--or-radius-full);
        background: var(--or-text-secondary);
        transition:
            transform 0.15s,
            background 0.15s;
    }

    &--on {
        .app-toggle__track {
            background: var(--or-accent-default);
        }

        .app-toggle__knob {
            background: var(--or-text-on-accent);
            transform: translateX(16px);
        }
    }
}
</style>
