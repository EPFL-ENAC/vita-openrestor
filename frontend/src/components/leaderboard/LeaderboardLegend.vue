<template>
    <div class="leaderboard-legend row items-center text-body-sm text-tertiary">
        <template v-if="showMetrics">
            <span class="row no-wrap items-center leaderboard-legend__best">
                <span class="leaderboard-legend__chip text-numeric-md text-default">
                    {{ sample }}
                </span>
                <span>{{ t('leaderboard.legend.best') }}</span>
            </span>
            <span class="row no-wrap leaderboard-legend__arrows">
                <span>{{ t('leaderboard.legend.higher') }}</span>
                <span>{{ t('leaderboard.legend.lower') }}</span>
            </span>
        </template>
        <q-space />
        <span>{{ t('leaderboard.legend.fictional') }}</span>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { formatDecimal } from 'src/utils/format';

// What the chips and the arrows of the table mean, and the note on the mock scores
defineProps<{
    // false when the dataset has no objective metrics: only the note stays
    showMetrics: boolean;
}>();

const { t, locale } = useI18n();

// A sample value on the chip of a best value
const sample = computed(() => formatDecimal(0, 2, locale.value));
</script>

<style scoped lang="scss">
.leaderboard-legend {
    gap: var(--or-space-16);

    &__best {
        gap: var(--or-space-4);
    }

    &__chip {
        padding: var(--or-space-2) var(--or-space-4);
        border-radius: var(--or-radius-sm);
        background: var(--or-bg-muted);
    }

    &__arrows {
        gap: var(--or-space-12);
    }
}
</style>
