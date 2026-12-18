<template>
    <div class="model-metrics row items-start">
        <section
            v-for="group in rows"
            :key="group.id"
            class="model-metrics__group col column no-wrap"
        >
            <h3 class="model-metrics__title text-overline text-tertiary">
                {{ t(`model.metrics.group.${group.id}`) }}
            </h3>
            <div
                v-for="metric in group.metrics"
                :key="metric.id"
                class="model-metrics__row row no-wrap items-center border-top-subtle"
            >
                <span class="col text-body-sm">{{ metric.name }}</span>
                <span
                    class="text-mono-sm text-tertiary"
                    role="img"
                    :aria-label="metric.directionLabel"
                >
                    {{ metric.arrow }}
                </span>
                <span class="model-metrics__value text-numeric-md">{{ metric.value }}</span>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ModelMetricGroup } from 'src/types/models';
import { formatDecimal } from 'src/utils/format';

// The full metric report of a result, one column per group. An arrow tells which direction
// is better. A metric that the report does not give stays blank.
const props = defineProps<{
    groups: ModelMetricGroup[];
}>();

const { t, locale } = useI18n();

const ARROWS = { higher: '↑', lower: '↓' } as const;

const rows = computed(() =>
    props.groups.map((group) => ({
        id: group.id,
        metrics: group.metrics.map((metric) => ({
            id: metric.id,
            name: metric.name,
            arrow: ARROWS[metric.direction],
            directionLabel: t(`model.metrics.${metric.direction}`),
            value:
                metric.value === null
                    ? ''
                    : formatDecimal(metric.value, metric.decimals, locale.value),
        })),
    })),
);
</script>

<style scoped lang="scss">
.model-metrics {
    gap: var(--or-space-24);

    &__group {
        min-width: 220px;
    }

    &__title {
        padding-bottom: var(--or-space-8);
    }

    &__row {
        gap: var(--or-space-8);
        padding: var(--or-space-8) 0;
    }

    &__value {
        flex-shrink: 0;
        width: 64px;
        text-align: right;
    }
}
</style>
