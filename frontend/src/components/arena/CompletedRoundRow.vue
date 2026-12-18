<template>
    <component
        :is="interactive ? 'button' : 'div'"
        :type="interactive ? 'button' : undefined"
        class="round-row row no-wrap items-center border-bottom-subtle"
        :class="{ 'plain-button': interactive }"
    >
        <span class="round-row__number text-numeric-md text-tertiary">{{ round.number }}</span>
        <span class="round-row__text col column no-wrap items-start">
            <span class="text-label-md text-default">{{ round.clipTitle }}</span>
            <span v-if="round.choice === 'tie'" class="text-body-sm text-secondary">
                {{ t('arena.rail.tie') }}
            </span>
            <span v-else class="round-row__pick row no-wrap items-center">
                <span class="text-body-sm text-secondary">{{ t('arena.rail.picked') }}</span>
                <source-tag :source="round.choice" />
            </span>
            <span v-if="round.listenerSplit" class="text-mono-sm text-tertiary">
                {{
                    t('arena.rail.listeners', {
                        a: round.listenerSplit[0],
                        b: round.listenerSplit[1],
                    })
                }}
            </span>
        </span>
        <app-icon v-if="interactive" name="chevron-right" :size="16" class="text-tertiary" />
    </component>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import SourceTag from 'components/SourceTag.vue';
import type { CompletedRound } from 'src/types/arena';

// One confirmed comparison in the side panel: the clip, the answer and how listeners split
withDefaults(
    defineProps<{
        round: CompletedRound;
        // A row of the public Arena opens the round (a button with a chevron)
        interactive?: boolean;
    }>(),
    { interactive: false },
);

const { t } = useI18n();
</script>

<style scoped lang="scss">
.round-row {
    gap: var(--or-space-12);
    width: 100%;
    padding: var(--or-space-12) 0;

    &__number {
        flex-shrink: 0;
        width: 16px;
    }

    &__text {
        gap: var(--or-space-4);
        min-width: 0;
    }

    &__pick {
        gap: var(--or-space-4);
    }
}
</style>
