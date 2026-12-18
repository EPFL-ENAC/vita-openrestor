<template>
    <div
        class="rating-bar row no-wrap items-center justify-end"
        :class="{ 'rating-bar--wide': wide }"
    >
        <span class="rating-bar__track" aria-hidden="true">
            <span
                v-if="rating !== null"
                class="rating-bar__fill"
                :style="{ width: `${share * 100}%` }"
            />
        </span>
        <span v-if="rating !== null" class="rating-bar__value text-numeric-lg text-right">
            {{ rating }}
        </span>
        <span v-else class="text-label-md text-tertiary text-no-wrap">
            {{ t('leaderboard.table.notRated') }}
        </span>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

// The preference rating of a model version: a short bar and the number.
// A version without a rating shows an empty bar and "Not rated".
withDefaults(
    defineProps<{
        // null: not rated yet
        rating: number | null;
        // The rating on the 0..1 scale of the bar, as the API gives it
        share: number;
        // The longer bar of the home page
        wide?: boolean;
    }>(),
    { wide: false },
);

const { t } = useI18n();
</script>

<style scoped lang="scss">
.rating-bar {
    gap: var(--or-space-8);

    &__track {
        flex-shrink: 0;
        width: 72px;
        height: 6px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-muted);
        overflow: hidden;
    }

    &__fill {
        display: block;
        height: 6px;
        border-radius: var(--or-radius-full);
        background: var(--or-bg-inverse);
    }

    &__value {
        width: 50px;
    }

    &--wide {
        gap: var(--or-space-12);

        .rating-bar__track {
            width: 110px;
        }

        .rating-bar__value {
            width: 52px;
        }
    }
}
</style>
