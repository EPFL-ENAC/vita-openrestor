<template>
    <section class="arena-result column no-wrap bg-surface border-default rounded-xl">
        <div class="arena-result__top row items-center">
            <div class="arena-result__text column no-wrap">
                <span class="arena-pre text-overline text-tertiary">
                    {{ t('arena.result.eyebrow', { n: roundNumber, points: reveal.pointsEarned }) }}
                </span>
                <h2 class="text-h3">{{ summary }}</h2>
            </div>
            <q-space />
            <app-button :label="t('arena.result.back')" :to="{ name: 'leaderboard' }" />
            <app-button
                variant="primary"
                icon="arrow-right"
                data-arena-keys
                :label="t('arena.result.next')"
                :shortcut="t('arena.keys.enter')"
                :loading="arena.sending"
                @click="emit('next')"
            />
        </div>

        <div class="arena-result__split column no-wrap">
            <div class="arena-result__bars row no-wrap" aria-hidden="true">
                <div
                    class="arena-result__bar"
                    :class="{ 'arena-result__bar--picked': reveal.choice === 'a' }"
                    :style="{ width: `${reveal.versions.a.listenerShare}%` }"
                />
                <div
                    class="arena-result__bar col"
                    :class="{ 'arena-result__bar--picked': reveal.choice === 'b' }"
                />
            </div>
            <div class="row no-wrap items-center">
                <span class="text-label-md" :class="shareClass('a')">
                    {{
                        t('arena.result.shareA', {
                            model: reveal.versions.a.model,
                            share: reveal.versions.a.listenerShare,
                        })
                    }}
                </span>
                <q-space />
                <span class="text-body-sm text-tertiary">{{ t('arena.result.splitCaption') }}</span>
                <q-space />
                <span class="text-label-md" :class="shareClass('b')">
                    {{
                        t('arena.result.shareB', {
                            model: reveal.versions.b.model,
                            share: reveal.versions.b.listenerShare,
                        })
                    }}
                </span>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { useArenaStore } from 'src/stores/arena';
import type { ArenaReveal } from 'src/types/arena';

// After the vote: what the listener picked, the two next steps, and how listeners split
const props = defineProps<{
    reveal: ArenaReveal;
    roundNumber: number;
}>();

const emit = defineEmits<{ next: [] }>();

const { t } = useI18n();
const arena = useArenaStore();

const summary = computed(() => {
    const { choice, versions } = props.reveal;
    if (choice === 'tie') {
        return t('arena.result.tie');
    }
    return t(choice === 'a' ? 'arena.result.pickedA' : 'arena.result.pickedB', {
        model: versions[choice].model,
    });
});

// The listener's pick is red, the other side is grey
function shareClass(side: 'a' | 'b'): string {
    return props.reveal.choice === side
        ? 'arena-result__share--picked'
        : 'arena-result__share--other';
}
</script>

<style scoped lang="scss">
.arena-result {
    gap: var(--or-space-20);
    padding: var(--or-space-20) var(--or-space-24);

    &__top {
        gap: var(--or-space-12);
    }

    &__text {
        gap: var(--or-space-4);
    }

    &__split {
        gap: var(--or-space-8);
    }

    &__bars {
        gap: var(--or-space-2);
    }

    &__bar {
        height: 10px;
        border-radius: var(--or-radius-full);
        background: var(--or-source-idle-default);

        &--picked {
            background: var(--or-source-selected-default);
        }
    }

    &__share--picked {
        color: var(--or-source-selected-text);
    }

    &__share--other {
        color: var(--or-source-idle-text);
    }
}

// Texts with a bullet keep the two spaces on each side of it, as in the design
.arena-pre {
    white-space: pre-wrap;
}
</style>
