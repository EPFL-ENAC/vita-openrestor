<template>
    <aside class="session-rail column no-wrap" :aria-label="t('arena.rail.session')">
        <div class="session-rail__head column no-wrap">
            <span class="text-overline text-tertiary">{{ t('arena.rail.session') }}</span>
            <div class="session-rail__points row no-wrap items-baseline">
                <span class="text-numeric-xl">{{ t('arena.rail.points', { points }) }}</span>
                <span class="text-body-sm text-secondary">
                    {{ t('arena.rail.ratings', session.completed.length) }}
                </span>
            </div>
        </div>

        <div class="session-rail__level column no-wrap bg-canvas border-subtle rounded-lg">
            <div class="row no-wrap items-center">
                <span class="text-h4">{{ t(`arena.level.${profile.level}`) }}</span>
                <q-space />
                <span class="text-mono-sm text-secondary">
                    {{
                        t('arena.rail.levelPoints', {
                            points: formatNumber(profile.points, locale),
                            next: formatNumber(profile.nextLevelPoints, locale),
                        })
                    }}
                </span>
            </div>
            <progress-line :value="profile.levelProgress" :label="t('arena.rail.levelProgress')" />
            <p class="text-body-sm text-secondary">
                {{
                    t('arena.rail.toNext', {
                        n: profile.ratingsToNextLevel,
                        level: t(`arena.level.${profile.nextLevel}`),
                    })
                }}
            </p>
            <div class="session-rail__badges row items-start">
                <span
                    v-for="badge in profile.badges"
                    :key="`${badge.tier}-${badge.dataset}`"
                    class="session-rail__badge arena-pre row no-wrap items-center text-label-sm"
                    :class="{ 'session-rail__badge--earned': badge.earned }"
                >
                    <app-icon name="award" :size="14" />
                    <span>
                        {{
                            t('arena.rail.badge', {
                                tier: t(`arena.tier.${badge.tier}`),
                                dataset: badge.dataset,
                            })
                        }}
                    </span>
                </span>
            </div>
            <p class="text-body-sm text-tertiary">{{ t('arena.rail.rules') }}</p>
        </div>

        <div class="column no-wrap">
            <span class="text-label-md text-secondary">{{ t('arena.rail.completed') }}</span>
            <p
                v-if="session.completed.length === 0"
                class="session-rail__empty text-body-sm text-tertiary"
            >
                {{ t('arena.rail.noRound') }}
            </p>
            <completed-round-row
                v-for="round in session.completed"
                :key="round.number"
                :round="round"
                interactive
                :aria-label="t('arena.rail.openRound', { n: round.number, clip: round.clipTitle })"
                @click="notice.preview()"
            />
        </div>

        <app-button
            class="self-start"
            :label="t('arena.rail.results')"
            :to="{ name: 'leaderboard' }"
        />

        <p class="text-body-sm text-tertiary">{{ t('arena.rail.note') }}</p>
    </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import CompletedRoundRow from 'components/arena/CompletedRoundRow.vue';
import ProgressLine from 'components/arena/ProgressLine.vue';
import { useNotice } from 'src/composables/useNotice';
import type { ArenaSession } from 'src/types/arena';
import { formatNumber } from 'src/utils/format';

// Side panel of the public Arena: the points of the session, the listener level and the
// comparisons already confirmed
const props = defineProps<{
    session: ArenaSession;
    // Points of the session after the vote that was just confirmed. null before the reveal.
    confirmedPoints: number | null;
}>();

const { t, locale } = useI18n();
const notice = useNotice();

const profile = computed(() => props.session.profile);
const points = computed(() => props.confirmedPoints ?? props.session.points);
</script>

<style scoped lang="scss">
.session-rail {
    &__head {
        gap: var(--or-space-4);
    }

    &__points {
        gap: var(--or-space-8);
    }

    &__level {
        gap: var(--or-space-8);
        padding: var(--or-space-16);
    }

    &__badges {
        gap: var(--or-space-8);
    }

    // A badge not earned yet is grey
    &__badge {
        gap: var(--or-space-4);
        height: 28px;
        padding: 0 var(--or-space-8);
        border-radius: var(--or-radius-full);
        background: var(--or-bg-muted);
        color: var(--or-text-tertiary);

        &--earned {
            background: var(--or-status-warning-subtle);
            color: var(--or-status-warning-text);
        }
    }

    &__empty {
        padding: var(--or-space-12) 0;
    }
}

// Texts with a bullet keep the two spaces on each side of it, as in the design
.arena-pre {
    white-space: pre-wrap;
}
</style>
