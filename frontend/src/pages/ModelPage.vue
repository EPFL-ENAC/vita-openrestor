<template>
    <div class="model-page column no-wrap" :class="{ 'model-page--refreshing': refreshing }">
        <model-owner-bar
            v-if="card && isOwner"
            :visibility="card.visibility"
            @update="notice.preview()"
            @share="shareOpen = true"
            @more="notice.preview()"
        />

        <div class="model-page__body page-column column no-wrap">
            <model-state-block v-if="status === 'loading'" loading :title="t('model.loading')" />

            <model-state-block
                v-else-if="status === 'error'"
                icon="alert"
                :title="t('model.error.title')"
            >
                <app-button :label="t('model.error.retry')" @click="retry" />
            </model-state-block>

            <model-state-block
                v-else-if="!card || !track"
                icon="search"
                :title="t('model.notFound.title')"
                :body="t('model.notFound.body')"
            >
                <app-button
                    variant="neutral"
                    :label="t('model.notFound.back')"
                    :to="{ name: 'leaderboard' }"
                />
            </model-state-block>

            <template v-else>
                <model-breadcrumb :track-name="track.name" :current="name" />
                <model-head
                    :card="card"
                    :track-name="track.name"
                    :track-code="track.code"
                    :scope-name="scopeName"
                />

                <model-state-block
                    v-if="!card.result"
                    class="bg-surface rounded-xl"
                    icon="upload"
                    :title="t('model.empty.title')"
                    :body="t('model.empty.body')"
                >
                    <app-button
                        variant="neutral"
                        icon="upload"
                        :label="t('model.empty.upload')"
                        @click="notice.preview()"
                    />
                    <app-button
                        :label="t('model.empty.protocol')"
                        :to="{ name: 'docs-protocol' }"
                    />
                </model-state-block>

                <template v-else>
                    <div
                        class="model-page__tabs row no-wrap items-end border-bottom-default"
                        role="tablist"
                        :aria-label="t('model.tab.label')"
                    >
                        <app-tab
                            v-for="item in TABS"
                            :key="item"
                            :label="t(`model.tab.${item}`)"
                            :active="item === tab"
                            @click="tab = item"
                        />
                    </div>

                    <model-scope-bar
                        :model-value="card.result.scopeId"
                        :scopes="card.scopes"
                        :metric-count="card.result.metricCount"
                        @update:model-value="selectScope"
                        @view-all="metricsOpen = true"
                    />

                    <div v-if="tab === 'listen'" class="model-page__columns row items-start">
                        <div v-if="featured" class="model-page__listening col column no-wrap">
                            <div class="model-page__heading column no-wrap">
                                <h2 class="text-h2">{{ t('model.listen.title') }}</h2>
                                <p class="text-body-md text-secondary">
                                    {{ t('model.listen.subtitle') }}
                                </p>
                            </div>
                            <model-pair-player
                                :clip="featured"
                                :position="featuredIndex + 1"
                                :count="card.result.clips.length"
                                :source="source"
                                :loaded="loaded"
                                :playing="playing"
                                :progress="progress"
                                :current-seconds="currentSeconds"
                                @toggle="play(featuredIndex)"
                                @update:source="setSource"
                                @seek="seek"
                            />
                            <model-pair-list
                                :items="otherPairs"
                                :count="card.result.clips.length"
                                @play="play"
                            />
                        </div>
                        <aside class="model-page__side column no-wrap">
                            <model-key-metrics
                                :metrics="card.result.keyMetrics"
                                :scope-name="scopeName"
                                :metric-count="card.result.metricCount"
                                @view-all="metricsOpen = true"
                            />
                            <model-about
                                :card="card"
                                :track-name="track.name"
                                :dataset-name="datasetName"
                            />
                        </aside>
                    </div>

                    <section
                        v-else-if="tab === 'metrics'"
                        class="model-page__panel column no-wrap bg-surface rounded-xl"
                    >
                        <model-metric-groups :groups="card.result.metricGroups" />
                        <p class="text-body-sm text-tertiary">{{ t('model.metrics.legend') }}</p>
                        <div class="row">
                            <app-button
                                size="sm"
                                icon="download"
                                :label="t('model.metrics.download')"
                                @click="notice.preview()"
                            />
                        </div>
                    </section>

                    <div v-else class="model-page__columns row items-start">
                        <model-about
                            class="col"
                            :card="card"
                            :track-name="track.name"
                            :dataset-name="datasetName"
                        />
                        <section
                            class="model-page__side model-page__links column no-wrap border-default rounded-lg"
                        >
                            <h3 class="text-h4">{{ t('model.details.links') }}</h3>
                            <model-link-buttons v-if="hasLinks" :links="card.links" />
                            <p v-else class="text-body-sm text-secondary">
                                {{ t('model.details.noLinks') }}
                            </p>
                        </section>
                    </div>

                    <all-metrics-dialog
                        v-model="metricsOpen"
                        :name="name"
                        :track-name="track.name"
                        :scope-name="scopeName"
                        :groups="card.result.metricGroups"
                    />
                </template>

                <share-result-dialog
                    v-if="isOwner"
                    v-model="shareOpen"
                    :version-id="card.versionId"
                    :version-label="name"
                />
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppTab from 'components/AppTab.vue';
import AllMetricsDialog from 'components/model/AllMetricsDialog.vue';
import ModelAbout from 'components/model/ModelAbout.vue';
import ModelBreadcrumb from 'components/model/ModelBreadcrumb.vue';
import ModelHead from 'components/model/ModelHead.vue';
import ModelKeyMetrics from 'components/model/ModelKeyMetrics.vue';
import ModelLinkButtons from 'components/model/ModelLinkButtons.vue';
import ModelMetricGroups from 'components/model/ModelMetricGroups.vue';
import ModelOwnerBar from 'components/model/ModelOwnerBar.vue';
import ModelPairList from 'components/model/ModelPairList.vue';
import ModelPairPlayer from 'components/model/ModelPairPlayer.vue';
import ModelScopeBar from 'components/model/ModelScopeBar.vue';
import ModelStateBlock from 'components/model/ModelStateBlock.vue';
import ShareResultDialog from 'components/model/ShareResultDialog.vue';
import { useModelCard } from 'components/model/useModelCard';
import { useModelPlayback } from 'components/model/useModelPlayback';
import { useNotice } from 'src/composables/useNotice';
import { DATASETS, TRACKS } from 'src/constants/datasets';
import { useAuthStore } from 'src/stores/auth';
import { OVERALL_SCOPE } from 'src/types/models';

// The model card: one version of a model on one track, with its listening pairs, its
// metrics and where its results come from. The owner of the version also gets a bar with
// the owner actions.
const TABS = ['listen', 'metrics', 'details'] as const;

const { t } = useI18n();
const route = useRoute();
const auth = useAuthStore();
const notice = useNotice();

const { card, status, refreshing, selectScope, retry } = useModelCard(() =>
    String(route.params.versionId),
);
const { featuredIndex, source, loaded, playing, progress, currentSeconds, play, setSource, seek } =
    useModelPlayback(() => card.value);

const tab = ref<(typeof TABS)[number]>('listen');
const metricsOpen = ref(false);
const shareOpen = ref(false);

const isOwner = computed(() => auth.isAuthenticated && card.value?.ownedByViewer === true);
const name = computed(() => (card.value ? `${card.value.model} ${card.value.version}` : ''));

const track = computed(() => {
    if (!card.value) {
        return null;
    }
    const found = TRACKS.find((item) => item.id === card.value?.trackId);
    if (!found) {
        throw new Error(`The model card names an unknown track "${card.value.trackId}"`);
    }
    return found;
});
const datasetName = computed(
    () => DATASETS.find((item) => item.id === track.value?.dataset)?.name ?? '',
);

// Name of the degradation class of the results on screen
const scopeName = computed(() => {
    const result = card.value?.result;
    if (!result || result.scopeId === OVERALL_SCOPE) {
        return t('model.scope.overall');
    }
    const scope = card.value?.scopes.find((item) => item.id === result.scopeId);
    if (!scope) {
        throw new Error(`The model card has no result class "${result.scopeId}"`);
    }
    return scope.name;
});

const hasLinks = computed(() =>
    Object.values(card.value?.links ?? {}).some((link) => link !== null),
);

// The featured pair is the one in the player (the first one before any clip plays);
// the list below it holds the other pairs.
const featured = computed(() => card.value?.result?.clips[featuredIndex.value] ?? null);
const otherPairs = computed(() =>
    (card.value?.result?.clips ?? [])
        .map((clip, index) => ({ clip, index }))
        .filter((item) => item.index !== featuredIndex.value),
);
</script>

<style scoped lang="scss">
.model-page {
    &__body {
        gap: var(--or-space-32);
        padding-top: var(--or-space-32);
        padding-bottom: var(--or-space-64);
    }

    &__tabs {
        gap: var(--or-space-24);
    }

    &__columns {
        gap: var(--or-space-40);
    }

    // The results of another class are on their way: the ones on screen dim until they arrive
    &__columns,
    &__panel {
        transition: opacity 0.15s;
    }

    &--refreshing &__columns,
    &--refreshing &__panel {
        opacity: 0.6;
    }

    &__listening {
        gap: var(--or-space-20);
        min-width: 0;
    }

    &__heading {
        gap: var(--or-space-4);
    }

    &__side {
        flex-shrink: 0;
        gap: var(--or-space-24);
        width: 360px;
    }

    &__panel {
        gap: var(--or-space-20);
        padding: var(--or-space-24);
    }

    &__links {
        gap: var(--or-space-12);
        padding: var(--or-space-24);
    }
}

// Below the desktop width, the side column goes under the listening pairs
@media (max-width: $breakpoint-sm-max) {
    .model-page__side {
        width: 100%;
    }
}
</style>
