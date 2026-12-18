<template>
    <account-card
        id="listening-profile"
        :title="t('account.listening.title')"
        :subtitle="t('account.listening.subtitle')"
    >
        <slot v-if="!profile" />
        <template v-else>
            <div class="listening-card__summary row no-wrap items-center">
                <div class="listening-card__level column no-wrap">
                    <span class="text-overline text-tertiary">{{
                        t('account.listening.level')
                    }}</span>
                    <span class="text-h2">{{ t(`account.level.${profile.level}`) }}</span>
                </div>
                <div class="col column no-wrap listening-card__progress">
                    <div class="row no-wrap items-center">
                        <span class="text-numeric-lg text-no-wrap">{{ pointsLabel }}</span>
                        <q-space />
                        <span
                            v-if="nextLevelLabel"
                            class="text-body-sm text-secondary text-no-wrap"
                        >
                            {{ nextLevelLabel }}
                        </span>
                    </div>
                    <div
                        class="listening-card__track bg-muted rounded-full"
                        role="progressbar"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        :aria-valuenow="Math.round(profile.levelProgress * 100)"
                        :aria-label="t('account.listening.progress')"
                    >
                        <div
                            class="listening-card__bar bg-inverse rounded-full"
                            :style="barStyle"
                        />
                    </div>
                </div>
                <app-button
                    icon="arrow-right"
                    :label="t('account.listening.openArena')"
                    :to="{ name: 'arena' }"
                />
            </div>

            <div class="listening-card__levels row no-wrap items-stretch">
                <div
                    v-for="level in levels"
                    :key="level.id"
                    class="listening-card__step col column no-wrap rounded-md"
                    :class="`listening-card__step--${level.state}`"
                    :aria-current="level.state === 'current' ? 'step' : undefined"
                >
                    <span class="text-label-md text-no-wrap">{{ level.name }}</span>
                    <span class="listening-card__detail text-mono-sm">{{ level.detail }}</span>
                </div>
            </div>

            <div class="listening-card__datasets row no-wrap items-start border-top-subtle">
                <div
                    v-for="dataset in datasets"
                    :key="dataset.id"
                    class="col column no-wrap listening-card__dataset"
                >
                    <div class="row no-wrap items-center">
                        <span class="text-label-md text-no-wrap">{{ dataset.name }}</span>
                        <q-space />
                        <span class="text-numeric-md text-secondary text-no-wrap">
                            {{ dataset.ratings }}
                        </span>
                    </div>
                    <div class="listening-card__badges row items-start">
                        <award-pill
                            v-for="badge in dataset.badges"
                            :key="badge.id"
                            :label="badge.label"
                            :earned="badge.earned"
                        />
                    </div>
                    <span v-if="dataset.next" class="text-body-sm text-tertiary">
                        {{ dataset.next }}
                    </span>
                </div>
            </div>
        </template>
    </account-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import { datasetById } from 'src/constants/datasets';
import type { ListeningProfile } from 'src/types/account';
import { formatNumber } from 'src/utils/format';
import AccountCard from './AccountCard.vue';
import AwardPill from './AwardPill.vue';

// The listener level, the points to the next level, and the badges of each dataset.
// While there is no profile (loading, or a failed load), the default slot shows in its place.
const props = defineProps<{
    profile: ListeningProfile | null;
}>();

const { t, locale } = useI18n();

const pointsLabel = computed(() =>
    t('account.listening.points', {
        points: formatNumber(props.profile?.points ?? 0, locale.value),
    }),
);

// "Specialist at 1,000 pts". Nothing at the last level.
const nextLevelLabel = computed(() => {
    const next = props.profile?.levels.find((level) => level.id === props.profile?.nextLevel);
    if (!next) {
        return null;
    }
    return t('account.listening.next', {
        level: t(`account.level.${next.id}`),
        points: formatNumber(next.points, locale.value),
    });
});

const barStyle = computed(() => ({ width: `${(props.profile?.levelProgress ?? 0) * 100}%` }));

// The four levels: the ones already passed, the current one, the ones ahead
const levels = computed(() => {
    const all = props.profile?.levels ?? [];
    const currentIndex = all.findIndex((level) => level.id === props.profile?.level);
    return all.map((level, index) => {
        const points = formatNumber(level.points, locale.value);
        let state: 'passed' | 'current' | 'ahead' = 'ahead';
        if (index < currentIndex) {
            state = 'passed';
        }
        if (index === currentIndex) {
            state = 'current';
        }
        let detail = t('account.listening.levelPoints', { points });
        if (level.ratings !== null) {
            detail = t('account.listening.levelDetail', { points, ratings: level.ratings });
        }
        return { id: level.id, name: t(`account.level.${level.id}`), detail, state };
    });
});

const datasets = computed(() =>
    (props.profile?.datasets ?? []).map((dataset) => ({
        id: dataset.datasetId,
        name: datasetById(dataset.datasetId).name,
        ratings: t('account.listening.ratings', dataset.ratings),
        badges: dataset.badges.map((badge) => ({
            id: badge.id,
            earned: badge.earned,
            label: t('account.listening.badge', {
                badge: t(`account.badge.${badge.id}`),
                ratings: badge.ratings,
            }),
        })),
        next:
            dataset.next &&
            t(
                'account.listening.toBadge',
                { badge: t(`account.badge.${dataset.next.badge}`) },
                dataset.next.remaining,
            ),
    })),
);
</script>

<style scoped lang="scss">
.listening-card {
    &__summary {
        gap: var(--or-space-24);
    }

    &__level {
        gap: var(--or-space-4);
        white-space: nowrap;
    }

    &__progress {
        gap: var(--or-space-8);
        min-width: 0;
    }

    &__track {
        height: 6px;
    }

    &__bar {
        height: 6px;
    }

    &__levels {
        gap: var(--or-space-8);
    }

    &__step {
        gap: var(--or-space-2);
        min-width: 0;
        padding: var(--or-space-12);
        background: var(--or-bg-surface);
        color: var(--or-text-tertiary);

        &--passed {
            color: var(--or-text-primary);

            .listening-card__detail {
                color: var(--or-text-tertiary);
            }
        }

        &--current {
            background: var(--or-bg-inverse);
            color: var(--or-text-inverse);
        }
    }

    // The two spaces on each side of the bullet stay
    &__detail {
        white-space: pre;
    }

    &__datasets {
        gap: var(--or-space-40);
        padding-top: var(--or-space-16);
    }

    &__dataset {
        gap: var(--or-space-8);
        min-width: 0;
    }

    &__badges {
        gap: var(--or-space-4);
    }
}

@media (max-width: $breakpoint-sm-max) {
    .listening-card__summary,
    .listening-card__levels,
    .listening-card__datasets {
        flex-wrap: wrap;
    }
}
</style>
