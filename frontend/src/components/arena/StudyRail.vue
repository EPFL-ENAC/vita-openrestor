<template>
    <aside class="study-rail column no-wrap" :aria-label="t('arena.study.rail.title')">
        <div class="study-rail__head column no-wrap">
            <span class="text-overline text-tertiary">{{ t('arena.study.rail.title') }}</span>
            <div class="study-rail__count row no-wrap items-baseline">
                <span class="text-numeric-xl">
                    {{ t('arena.study.rail.done', { done, total: study.total }) }}
                </span>
                <span class="text-body-sm text-secondary">{{
                    t('arena.study.rail.doneLabel')
                }}</span>
            </div>
        </div>

        <div class="study-rail__progress column no-wrap bg-canvas border-subtle rounded-lg">
            <div class="row no-wrap items-center">
                <span class="text-h4">{{ t('arena.study.rail.progress') }}</span>
                <q-space />
                <span class="text-mono-sm text-secondary">
                    {{ t('arena.study.rail.fraction', { done, total: study.total }) }}
                </span>
            </div>
            <progress-line :value="done / study.total" :label="t('arena.study.rail.progress')" />
            <p class="text-body-sm text-secondary">{{ remainingText }}</p>
        </div>

        <div class="study-rail__rounds column no-wrap">
            <span class="text-label-md text-secondary">{{ t('arena.study.rail.choices') }}</span>
            <completed-round-list
                class="study-rail__list"
                :rounds="study.choices"
                :empty-text="t('arena.study.rail.none')"
            />
        </div>

        <!-- Stays at the bottom of the panel: the list above scrolls -->
        <p class="study-rail__foot text-body-sm text-tertiary">
            {{ t('arena.study.rail.note') }}
        </p>
    </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import CompletedRoundList from 'components/arena/CompletedRoundList.vue';
import ProgressLine from 'components/arena/ProgressLine.vue';
import type { ListenerStudy } from 'src/types/arena';

// Side panel of a listening study: how far the listener is, and the answers so far
const props = defineProps<{
    study: ListenerStudy;
}>();

const { t } = useI18n();

const done = computed(() => props.study.choices.length);

// The design writes small counts as words
const REMAINING_KEYS = [
    'arena.study.remaining.0',
    'arena.study.remaining.1',
    'arena.study.remaining.2',
] as const;
const remainingText = computed(() => {
    const remaining = props.study.total - done.value;
    const key = REMAINING_KEYS[remaining];
    return key ? t(key) : t('arena.study.remaining.many', { n: remaining });
});
</script>

<style scoped lang="scss">
.study-rail {
    &__head {
        gap: var(--or-space-4);
    }

    &__count {
        gap: var(--or-space-8);
    }

    &__progress {
        gap: var(--or-space-8);
        padding: var(--or-space-16);
    }

    // Takes the height left in the panel; the list in it scrolls
    &__rounds {
        flex: 1 1 0;
        min-height: 160px;
    }

    &__foot {
        flex-shrink: 0;
    }
}

// Under the comparison (narrow window) the panel has no fixed height: the list keeps a height
// of its own and scrolls
@media (max-width: $breakpoint-sm-max) {
    .study-rail__rounds {
        flex: none;
        min-height: 0;
    }

    .study-rail__list {
        flex: none;
        max-height: 480px;
    }
}
</style>
