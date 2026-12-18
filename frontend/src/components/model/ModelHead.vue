<template>
    <header class="model-head row items-end">
        <div class="model-head__identity column no-wrap">
            <div class="model-head__title row items-center">
                <h1 class="text-display-lg">{{ card.model }}</h1>
                <span class="text-numeric-lg text-tertiary">{{ card.version }}</span>
                <app-badge :label="t(`model.badge.${card.visibility}`)" :tone="badgeTone" />
            </div>
            <p class="text-body-md text-secondary">
                {{ card.team }}
                <span class="model-head__bullet" aria-hidden="true">•</span>
                {{ trackName }}
                <span class="model-head__bullet" aria-hidden="true">•</span>
                {{ t('model.updated', { date: updated }) }}
            </p>
            <model-link-buttons :links="card.links" />
        </div>

        <q-space />

        <div v-if="stats.length > 0" class="model-head__stats row items-start">
            <stat-block
                v-for="stat in stats"
                :key="stat.key"
                :label="stat.label"
                :value="stat.value"
                :note="stat.note"
            />
        </div>
    </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppBadge from 'components/AppBadge.vue';
import StatBlock from 'components/StatBlock.vue';
import ModelLinkButtons from 'components/model/ModelLinkButtons.vue';
import type { ModelCard, ModelResult } from 'src/types/models';
import { formatDate, formatDecimal, formatNumber } from 'src/utils/format';

// Name, version and status of the model version, who made it, its public links, and the
// four key numbers of the selected results.
const props = defineProps<{
    card: ModelCard;
    trackName: string;
    // Short name of the track, as the rank note writes it: SSB
    trackCode: string;
    // Name of the selected degradation class
    scopeName: string;
}>();

const { t, locale } = useI18n();

const badgeTone = computed(() => (props.card.visibility === 'published' ? 'success' : 'neutral'));
const updated = computed(() => formatDate(props.card.updatedAt, locale.value));

interface HeadStat {
    key: string;
    label: string;
    value: string;
    note: string;
}

function rankStat(result: ModelResult): HeadStat {
    const stat = {
        key: 'rank',
        label: t('model.stat.rank'),
        value: t('model.stat.none'),
        note: t('model.stat.rankNone'),
    };
    if (result.rank !== null) {
        stat.value = t('model.stat.rankValue', { rank: result.rank });
        stat.note = t('model.stat.rankNote', {
            count: result.rankedCount,
            track: props.trackCode,
            scope: props.scopeName,
        });
    }
    return stat;
}

function preferenceStat(result: ModelResult): HeadStat {
    const stat = {
        key: 'preference',
        label: t('model.stat.preference'),
        value: t('model.stat.none'),
        note: t('model.stat.notRated'),
    };
    if (result.preference !== null) {
        // A rating has no thousands separator: 1058
        stat.value = String(result.preference);
        stat.note = t(
            'model.stat.votes',
            { count: formatNumber(result.votes, locale.value) },
            result.votes,
        );
    }
    return stat;
}

// The signal metric that the card shows first: SI-SDR, with its unit
function signalStat(result: ModelResult): HeadStat[] {
    const key = result.keyMetrics.find((metric) => metric.id === 'si_sdr_db');
    const reported = result.metricGroups
        .flatMap((group) => group.metrics)
        .find((metric) => metric.id === 'si_sdr_db');
    if (!key || !reported || key.value === null) {
        return [];
    }
    const value = formatDecimal(key.value, key.decimals, locale.value);
    return [
        {
            key: key.id,
            label: key.name,
            value: key.unit === null ? value : t('model.stat.withUnit', { value, unit: key.unit }),
            note: t(`model.stat.${reported.direction}`),
        },
    ];
}

function coverageStat(): HeadStat[] {
    const coverage = props.card.coverage;
    if (coverage === null) {
        return [];
    }
    return [
        {
            key: 'coverage',
            label: t('model.stat.coverage'),
            value: t('model.stat.coverageValue', coverage),
            note: t('model.stat.coverageNote'),
        },
    ];
}

const stats = computed<HeadStat[]>(() => {
    const result = props.card.result;
    if (result === null) {
        return [];
    }
    return [rankStat(result), preferenceStat(result), ...signalStat(result), ...coverageStat()];
});
</script>

<style scoped lang="scss">
.model-head {
    gap: var(--or-space-24) var(--or-space-48);

    &__identity {
        gap: var(--or-space-12);
        min-width: 0;
    }

    &__title {
        gap: var(--or-space-12);
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }

    &__stats {
        gap: var(--or-space-24) var(--or-space-40);
        padding-bottom: var(--or-space-4);
    }
}
</style>
