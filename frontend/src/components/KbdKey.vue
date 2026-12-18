<template>
    <kbd
        class="kbd-key row inline no-wrap items-center justify-center text-mono-sm"
        :class="`kbd-key--${tone}`"
    >
        {{ label }}
    </kbd>
</template>

<script setup lang="ts">
// Keyboard shortcut hint (Figma "Kbd"). Default on neutral surfaces, accent inside a selected
// row or lane, on-accent inside a solid accent button, on-inverse inside a neutral button.
export type KbdTone = 'default' | 'accent' | 'on-accent' | 'on-inverse';

withDefaults(
    defineProps<{
        label: string;
        tone?: KbdTone;
    }>(),
    { tone: 'default' },
);
</script>

<style scoped lang="scss">
.kbd-key {
    flex-shrink: 0;
    height: 22px;
    min-width: 22px;
    padding: 0 var(--or-space-4);
    border-radius: var(--or-radius-sm);
    background: var(--or-bg-muted);
    color: var(--or-text-secondary);

    &--accent {
        background: var(--or-source-selected-subtle);
        color: var(--or-source-selected-text);
    }

    &--on-accent {
        background: var(--or-accent-hover);
        color: var(--or-text-on-accent);
    }

    &--on-inverse {
        background: var(--or-text-secondary);
        color: var(--or-text-inverse);
    }
}
</style>
