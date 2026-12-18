<template>
    <section class="model-about column no-wrap border-default rounded-lg">
        <h3 class="model-about__title text-h4">{{ t('model.about.title') }}</h3>
        <dl class="model-about__list column no-wrap">
            <div
                v-for="row in rows"
                :key="row.key"
                class="model-about__row row no-wrap items-start text-body-sm"
            >
                <dt class="model-about__label text-secondary">{{ row.label }}</dt>
                <dd class="model-about__value col">{{ row.value }}</dd>
            </div>
        </dl>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ModelCard } from 'src/types/models';

// Where the results of the card come from: track, dataset release, files received, and the
// listening studies that use the version
const props = defineProps<{
    card: ModelCard;
    trackName: string;
    datasetName: string;
}>();

const { t } = useI18n();

const testOutputs = computed(() => {
    // A track with degradation classes counts its Test clips per class
    const key =
        props.card.scopes.length > 0
            ? 'model.about.testOutputsPerClass'
            : 'model.about.testOutputsTotal';
    return t(key, props.card.testOutputs);
});

const metrics = computed(() =>
    props.card.result === null ? t('model.about.metricsPending') : t('model.about.metricsValue'),
);

const studies = computed(() => {
    const { active, votes } = props.card.listeningStudies;
    if (active === 0 && votes === 0) {
        return t('model.about.studiesNone');
    }
    return t('model.about.studiesValue', { active, votes });
});

const rows = computed(() => {
    const list = [
        { key: 'track', label: t('model.about.track'), value: props.trackName },
        {
            key: 'dataset',
            label: t('model.about.dataset'),
            value: t('model.about.datasetValue', {
                dataset: props.datasetName,
                version: props.card.datasetVersion,
            }),
        },
        { key: 'testOutputs', label: t('model.about.testOutputs'), value: testOutputs.value },
        { key: 'metrics', label: t('model.about.metrics'), value: metrics.value },
    ];
    if (props.card.demoAudio !== null) {
        list.push({
            key: 'demoAudio',
            label: t('model.about.demoAudio'),
            value: props.card.demoAudio,
        });
    }
    list.push({ key: 'studies', label: t('model.about.studies'), value: studies.value });
    return list;
});
</script>

<style scoped lang="scss">
.model-about {
    padding: var(--or-space-24);

    &__title {
        padding-bottom: var(--or-space-8);
    }

    &__list {
        margin: 0;
    }

    &__row {
        gap: var(--or-space-12);
        padding: var(--or-space-8) 0;
    }

    &__label {
        flex-shrink: 0;
        width: 120px;
    }

    &__value {
        min-width: 0;
        margin: 0;
    }
}
</style>
