<template>
    <q-btn
        unelevated
        no-caps
        no-wrap
        :ripple="false"
        class="app-button"
        :class="[
            `app-button--${variant}`,
            `app-button--${size}`,
            textClass,
            { 'full-width': block },
        ]"
    >
        <app-icon v-if="icon" :name="icon" :size="iconSize" />
        <span>{{ label }}</span>
        <kbd-key v-if="shortcut" :label="shortcut" :tone="shortcutTone" />
    </q-btn>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AppIcon from 'components/AppIcon.vue';
import KbdKey, { type KbdTone } from 'components/KbdKey.vue';
import type { IconName } from 'src/constants/icons';

// Pill button from the design (Figma "Button"). Primary is the one accent action of a view,
// neutral is for strong actions that do not play sound, secondary and ghost are for the rest,
// danger is only for actions that cannot be undone.
// Every other q-btn attribute (to, href, type, disable, loading, @click) passes through.
export type ButtonVariant = 'primary' | 'neutral' | 'secondary' | 'ghost' | 'danger';

const props = withDefaults(
    defineProps<{
        label: string;
        variant?: ButtonVariant;
        size?: 'md' | 'sm';
        // Icon before the label
        icon?: IconName | undefined;
        // Keyboard shortcut shown in a key cap after the label
        shortcut?: string | undefined;
        // Takes the full width of its container
        block?: boolean;
    }>(),
    { variant: 'secondary', size: 'md', icon: undefined, shortcut: undefined, block: false },
);

const textClass = computed(() => (props.size === 'md' ? 'text-label-lg' : 'text-label-md'));
const iconSize = computed(() => (props.size === 'md' ? 18 : 16));

// The key cap takes the tone that suits the button style
const SHORTCUT_TONES: Partial<Record<ButtonVariant, KbdTone>> = {
    primary: 'on-accent',
    neutral: 'on-inverse',
};
const shortcutTone = computed<KbdTone>(() => SHORTCUT_TONES[props.variant] ?? 'default');
</script>

<style scoped lang="scss">
// Typography comes from the global text class in the template
.app-button {
    min-height: 0;
    height: 40px;
    padding: 0 var(--or-space-20);
    color: var(--or-text-primary);

    :deep(.q-btn__content) {
        gap: var(--or-space-8);
    }

    &--sm {
        height: 32px;
        padding: 0 var(--or-space-12);
    }

    &--primary {
        background: var(--or-accent-default);
        color: var(--or-text-on-accent);

        &:hover {
            background: var(--or-accent-hover);
        }

        // The hover color above replaces Quasar's overlay
        :deep(.q-focus-helper) {
            display: none;
        }
    }

    &--neutral {
        background: var(--or-bg-inverse);
        color: var(--or-text-inverse);
    }

    &--secondary {
        border: 1px solid var(--or-border-strong);
    }

    &--danger {
        border: 1px solid var(--or-status-danger-default);
        color: var(--or-status-danger-text);
    }
}
</style>
