<template>
    <span
        class="source-tag row inline no-wrap items-center justify-center text-label-sm"
        :class="[`source-tag--${state}`, { 'source-tag--wide': source === 'input' }]"
    >
        {{ t(`source.tag.${source}`) }}
    </span>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

// Names a source: A, B or the degraded input (Figma "Source tag"). Color shows state, not
// identity: the source that plays is accent red, the others are grey. Use on-accent when
// the tag sits on a solid accent button.
export type SourceId = 'a' | 'b' | 'input';

withDefaults(
    defineProps<{
        source: SourceId;
        state?: 'selected' | 'idle' | 'on-accent';
    }>(),
    { state: 'idle' },
);

const { t } = useI18n();
</script>

<style scoped lang="scss">
.source-tag {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    border-radius: var(--or-radius-sm);
    background: var(--or-source-idle-subtle);
    color: var(--or-source-idle-text);

    &--wide {
        width: 30px;
    }

    &--selected {
        background: var(--or-source-selected-default);
        color: var(--or-text-on-accent);
    }

    &--on-accent {
        background: var(--or-text-on-accent);
        color: var(--or-accent-default);
    }
}
</style>
