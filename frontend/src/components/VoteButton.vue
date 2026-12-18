<template>
    <button
        type="button"
        class="vote-button plain-button row inline no-wrap items-center text-label-lg"
        :class="{ 'vote-button--selected': selected, 'vote-button--tie': choice === 'tie' }"
        :aria-pressed="selected"
    >
        <source-tag
            v-if="choice !== 'tie'"
            :source="choice"
            :state="selected ? 'on-accent' : 'idle'"
        />
        <span>{{ label }}</span>
        <kbd-key v-if="shortcut" :label="shortcut" :tone="selected ? 'on-accent' : 'default'" />
    </button>
</template>

<script setup lang="ts">
import KbdKey from 'components/KbdKey.vue';
import SourceTag from 'components/SourceTag.vue';

// The ballot choice (Figma "Vote button"). Hover fills the button. Selected is a solid accent
// pill: white label, inverted source tag and a darker key cap.
withDefaults(
    defineProps<{
        choice: 'a' | 'b' | 'tie';
        label: string;
        selected?: boolean;
        // Key shown in the cap (1, 2, 3)
        shortcut?: string | undefined;
    }>(),
    { selected: false, shortcut: undefined },
);
</script>

<style scoped lang="scss">
.vote-button {
    flex-shrink: 0;
    gap: var(--or-space-8);
    height: 48px;
    padding: 0 var(--or-space-12) 0 var(--or-space-8);
    border: 1px solid var(--or-border-strong);
    border-radius: var(--or-radius-full);
    color: var(--or-text-primary);
    white-space: nowrap;

    &--tie {
        padding-left: var(--or-space-16);
    }

    &:hover {
        background: var(--or-bg-hover);
    }

    &--selected,
    &--selected:hover {
        border-color: var(--or-source-selected-default);
        background: var(--or-source-selected-default);
        color: var(--or-text-on-accent);
    }
}
</style>
