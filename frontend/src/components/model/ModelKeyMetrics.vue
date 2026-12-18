<template>
    <section class="model-key column no-wrap bg-surface rounded-lg">
        <div class="model-key__header row no-wrap items-center">
            <h3 class="text-h4">{{ t('model.keyMetrics.title') }}</h3>
            <q-space />
            <span class="text-mono-sm text-tertiary">{{ scopeName }}</span>
        </div>

        <div
            v-for="metric in rows"
            :key="metric.id"
            class="model-key__row row no-wrap items-center border-bottom-subtle"
        >
            <div class="col column no-wrap model-key__name">
                <span class="text-label-md">{{ metric.name }}</span>
                <span class="text-body-sm text-tertiary">{{
                    t(`model.keyMetrics.note.${metric.id}`)
                }}</span>
            </div>
            <span class="text-numeric-lg">{{ metric.value }}</span>
            <span class="model-key__rank text-mono-sm text-tertiary">{{ metric.rank }}</span>
        </div>

        <div class="model-key__footer row">
            <button
                type="button"
                class="plain-button text-label-md text-link"
                @click="emit('viewAll')"
            >
                {{ t('model.metrics.all', { count: metricCount }) }}
                <span class="model-key__arrow" aria-hidden="true">→</span>
            </button>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ModelKeyMetric } from 'src/types/models';
import { formatDecimal } from 'src/utils/format';

// The six metrics that the card shows first, each with its place among the published
// versions of the track
const props = defineProps<{
    metrics: ModelKeyMetric[];
    // Name of the selected degradation class
    scopeName: string;
    // Number of metrics in the full report
    metricCount: number;
}>();

const emit = defineEmits<{ viewAll: [] }>();

const { t, locale } = useI18n();

function valueText(metric: ModelKeyMetric): string {
    if (metric.value === null) {
        return t('model.stat.none');
    }
    // A rating has no thousands separator: 1058
    if (metric.decimals === 0) {
        return String(metric.value);
    }
    return formatDecimal(metric.value, metric.decimals, locale.value);
}

function rankText(metric: ModelKeyMetric): string {
    if (metric.rank === null) {
        return '';
    }
    return t('model.keyMetrics.rank', { rank: metric.rank });
}

const rows = computed(() =>
    props.metrics.map((metric) => ({
        id: metric.id,
        name: metric.name,
        value: valueText(metric),
        rank: rankText(metric),
    })),
);
</script>

<style scoped lang="scss">
.model-key {
    gap: var(--or-space-4);
    padding: var(--or-space-24);

    &__header {
        padding-bottom: var(--or-space-8);
    }

    &__row {
        gap: var(--or-space-12);
        padding: var(--or-space-8) 0;
    }

    &__name {
        min-width: 0;
    }

    &__rank {
        flex-shrink: 0;
        width: 36px;
        text-align: right;
    }

    &__footer {
        padding-top: var(--or-space-12);
    }

    &__arrow {
        margin-left: var(--or-space-4);
    }
}
</style>
