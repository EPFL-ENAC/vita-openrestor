<template>
    <div
        class="leaderboard-row leaderboard-table__grid relative-position items-center border-bottom-subtle"
        :class="{ 'rounded-md': !preview }"
        role="row"
    >
        <span class="text-numeric-md text-tertiary" role="cell">{{ rankText }}</span>

        <span class="leaderboard-row__play" role="cell">
            <play-button
                tone="neutral"
                size="sm"
                :playing="playing"
                :label="playLabel"
                @click="emit('play')"
            />
        </span>

        <div class="leaderboard-row__model column no-wrap" role="cell">
            <div class="row no-wrap items-center leaderboard-row__name">
                <router-link
                    :to="{ name: 'model', params: { versionId: row.versionId } }"
                    class="leaderboard-row__link plain-link text-label-lg ellipsis"
                >
                    {{ row.model }}
                </router-link>
                <span class="text-mono-sm text-tertiary text-no-wrap">{{ row.versionLabel }}</span>
            </div>
            <span class="text-body-sm text-secondary ellipsis">
                <template v-if="showVisibility">
                    {{ t(`leaderboard.visibility.${row.visibility}`) }}
                    <span class="leaderboard-row__bullet" aria-hidden="true">•</span>
                </template>
                {{ row.team }}
            </span>
        </div>

        <span v-if="preview" role="cell">
            <waveform-bars :peaks="peaks" :height="28" />
        </span>

        <span role="cell">
            <rating-bar :rating="row.rating" :share="row.ratingShare" :wide="preview" />
        </span>

        <span class="text-numeric-md text-secondary text-right" role="cell">
            {{ formatNumber(row.votes, locale) }}
        </span>

        <span
            v-for="metric in metrics"
            :key="metric.key"
            class="row no-wrap justify-end"
            role="cell"
        >
            <span class="text-numeric-md" :class="valueClass(metric)">
                {{ valueText(metric) }}
            </span>
        </span>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import PlayButton from 'components/PlayButton.vue';
import WaveformBars from 'components/WaveformBars.vue';
import RatingBar from 'components/leaderboard/RatingBar.vue';
import { formatDecimal, formatNumber } from 'src/utils/format';
import { peaksFor } from 'src/utils/waveform';
import type { LeaderboardMetric, LeaderboardRow } from 'src/types/leaderboard';

// One model version of the leaderboard table. The model name is the link to the model card
// and covers the whole row; the play button stays above it.
const props = defineProps<{
    row: LeaderboardRow;
    metrics: LeaderboardMetric[];
    // The short table of the home page: a waveform column, a longer bar, plain values
    preview: boolean;
    // "Public", "Published" or "Private" before the team (Studio · My leaderboard)
    showVisibility: boolean;
    playing: boolean;
}>();

const emit = defineEmits<{ play: [] }>();

const { t, locale } = useI18n();

const NOT_RANKED = '–';

const rankText = computed(() => props.row.rank ?? NOT_RANKED);
const name = computed(() => `${props.row.model} ${props.row.versionLabel}`);
const playLabel = computed(() =>
    props.playing
        ? t('leaderboard.table.pause', { name: name.value })
        : t('leaderboard.table.play', { name: name.value }),
);
// The picture of the clip is the same for every visit
const peaks = computed(() => peaksFor(`preview/${props.row.versionId}`));

function valueText(metric: LeaderboardMetric): string {
    const value = props.row.metrics[metric.key];
    return value === undefined ? NOT_RANKED : formatDecimal(value, metric.decimals, locale.value);
}

// The best comparable value of a column sits on a grey chip. The home table has no chips.
function valueClass(metric: LeaderboardMetric): string {
    if (props.preview) {
        return 'text-default';
    }
    return props.row.best.includes(metric.key)
        ? 'leaderboard-row__value leaderboard-row__value--best text-default'
        : 'leaderboard-row__value text-secondary';
}
</script>

<style scoped lang="scss">
.leaderboard-row {
    &:hover {
        background: var(--or-bg-surface);
    }

    &__play {
        // Above the link that covers the row
        position: relative;
        z-index: 1;
        display: flex;
    }

    &__model {
        min-width: 0;
    }

    &__name {
        gap: var(--or-space-8);
        min-width: 0;
    }

    &__link {
        color: var(--or-text-primary);

        // The link takes the whole row
        &::after {
            content: '';
            position: absolute;
            inset: 0;
        }

        &:focus-visible {
            outline: none;

            &::after {
                border-radius: var(--or-radius-md);
                outline: 2px solid var(--or-border-focus);
                outline-offset: -2px;
            }
        }
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }

    &__value {
        padding: var(--or-space-2) var(--or-space-4);
        border-radius: var(--or-radius-sm);

        &--best {
            background: var(--or-bg-muted);
        }
    }
}
</style>
