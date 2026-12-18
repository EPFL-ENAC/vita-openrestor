<template>
    <div class="segmented-switch row inline no-wrap items-center" role="radiogroup">
        <button
            v-for="option in options"
            :key="option.value"
            type="button"
            role="radio"
            class="segmented-switch__option plain-button row no-wrap items-center justify-center"
            :class="[
                textClass,
                `segmented-switch__option--${size}`,
                { 'segmented-switch__option--selected': option.value === modelValue },
            ]"
            :aria-checked="option.value === modelValue"
            @click="emit('update:modelValue', option.value)"
        >
            <app-icon v-if="option.icon" :name="option.icon" :size="16" />
            <span>{{ option.label }}</span>
        </button>
    </div>
</template>

<script setup lang="ts" generic="T extends string">
import { computed } from 'vue';
import AppIcon from 'components/AppIcon.vue';
import type { IconName } from 'src/constants/icons';

// Two or three choices in one pill: Input / Restored, Clean / Degraded, Sign in / Create
// account, Public / My workspace. The selected choice is the raised segment.
export interface SegmentOption<V extends string> {
    value: V;
    label: string;
    icon?: IconName;
}

const props = withDefaults(
    defineProps<{
        modelValue: T;
        options: SegmentOption<T>[];
        // sm: 28 px segments (players). md: 36 px segments (page controls).
        size?: 'sm' | 'md';
    }>(),
    { size: 'sm' },
);

const emit = defineEmits<{ 'update:modelValue': [value: T] }>();

const textClass = computed(() => (props.size === 'md' ? 'text-label-md' : 'text-label-sm'));
</script>

<style scoped lang="scss">
.segmented-switch {
    flex-shrink: 0;
    gap: var(--or-space-2);
    padding: var(--or-space-2);
    border-radius: var(--or-radius-full);
    background: var(--or-bg-muted);

    &__option {
        gap: var(--or-space-8);
        height: 28px;
        padding: 0 var(--or-space-12);
        border-radius: var(--or-radius-full);
        color: var(--or-text-secondary);
        white-space: nowrap;

        &--md {
            height: 36px;
            padding: 0 var(--or-space-16);
        }

        &--selected {
            background: var(--or-bg-canvas);
            box-shadow: var(--or-elevation-1);
            color: var(--or-text-primary);
        }
    }
}
</style>
