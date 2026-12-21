<template>
    <div class="leaderboard-view column no-wrap">
        <dataset-picker
            :model-value="board.dataset"
            @update:model-value="(id) => board.setDataset(id)"
        />

        <leaderboard-filters
            v-if="board.datasetOptions"
            :tracks="board.datasetOptions.tracks"
            :track="board.track"
            :degradations="board.datasetOptions.degradations"
            :degradation="board.degradation"
            :find="board.find"
            :latest-only="board.latestOnly"
            @update:track="(track) => board.setTrack(track)"
            @update:degradation="(id) => board.setDegradation(id)"
            @update:find="(text) => (board.find = text)"
            @update:latest-only="(value) => board.setLatestOnly(value)"
        >
            <!-- Each menu opens from the element that holds it, so a span holds the button
                 and its menu -->
            <span class="row inline no-wrap">
                <app-button :label="modelsLabel" aria-haspopup="menu" />
                <checklist-menu
                    :title="t('leaderboard.models.title')"
                    :items="modelItems"
                    :model-value="board.shownPublic"
                    @update:model-value="(ids) => board.setShownPublic(ids)"
                />
            </span>
            <span v-if="board.datasetOptions.hasMetrics" class="row inline no-wrap">
                <app-button icon="sliders" :label="metricsLabel" aria-haspopup="menu" />
                <checklist-menu
                    :title="t('leaderboard.metrics.title')"
                    :items="metricItems"
                    :model-value="visibleMetricKeys"
                    @update:model-value="(keys) => board.setVisibleMetrics(keys)"
                />
            </span>
        </leaderboard-filters>

        <info-note v-if="board.datasetOptions" :title="noteTitle">{{ noteText }}</info-note>

        <div v-if="board.error" class="leaderboard-view__state column items-start" role="alert">
            <span class="text-label-lg">{{ t('leaderboard.state.error') }}</span>
            <span class="text-body-sm text-secondary">{{ board.error }}</span>
            <app-button size="sm" :label="t('leaderboard.state.retry')" @click="board.load()" />
        </div>
        <div
            v-else-if="!board.board"
            class="leaderboard-view__state text-body-md text-secondary"
            role="status"
        >
            {{ t('leaderboard.state.loading') }}
        </div>
        <template v-else>
            <div
                class="leaderboard-view__table"
                :class="{ 'leaderboard-view__table--loading': board.loading }"
                :aria-busy="board.loading"
            >
                <leaderboard-table
                    :rows="board.rows"
                    :metrics="board.visibleMetrics"
                    :sort="board.sort"
                    :show-visibility="scope === 'workspace'"
                    :is-playing="board.isPlaying"
                    @sort="(key) => board.sortBy(key)"
                    @play="(row) => board.play(row)"
                />
                <p
                    v-if="board.rows.length === 0"
                    class="leaderboard-view__state text-body-md text-secondary"
                >
                    {{ t('leaderboard.state.empty') }}
                </p>
            </div>
            <!-- A dataset without objective metrics has no chips and no arrows to explain -->
            <leaderboard-legend v-if="board.visibleMetrics.length > 0" />
        </template>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import DatasetPicker from 'components/DatasetPicker.vue';
import InfoNote from 'components/InfoNote.vue';
import ChecklistMenu from 'components/leaderboard/ChecklistMenu.vue';
import LeaderboardFilters from 'components/leaderboard/LeaderboardFilters.vue';
import LeaderboardLegend from 'components/leaderboard/LeaderboardLegend.vue';
import LeaderboardTable from 'components/leaderboard/LeaderboardTable.vue';
import { useLeaderboardStore } from 'src/stores/leaderboard';
import type { LeaderboardScope, TrackFilter } from 'src/types/leaderboard';

// Everything of a leaderboard below the page title: dataset chips, filters, the note on the
// selection, the table and its legend. The Leaderboard page shows the public scope, and
// Studio · My leaderboard the workspace scope.
const props = defineProps<{
    scope: LeaderboardScope;
}>();

const { t } = useI18n();
const board = useLeaderboardStore();

// Two no-break spaces around the bullet, as the design writes "A  •  B"
const BULLET = '\u00a0\u00a0•\u00a0\u00a0';

onMounted(() => board.open(props.scope));

const visibleMetricKeys = computed(() => board.visibleMetrics.map((metric) => metric.key));

const metricItems = computed(() =>
    (board.options?.metrics ?? []).map((metric) => ({ value: metric.key, label: metric.label })),
);

// The preference rating always shows and counts as one of the metrics: "10 of 14"
const metricsLabel = computed(() =>
    t('leaderboard.metrics.button', {
        shown: visibleMetricKeys.value.length + 1,
        total: metricItems.value.length + 1,
    }),
);

const modelItems = computed(() =>
    board.publicRows.map((row) => ({
        value: row.versionId,
        label: `${row.model} ${row.versionLabel}`,
    })),
);

// Public board: "Compare models", with the number of models once some are left out.
// Workspace board: "Public models • 2".
const modelsLabel = computed(() => {
    const shown = board.publicRows.filter((row) => board.shownPublic.includes(row.versionId));
    if (props.scope === 'workspace') {
        return t('leaderboard.models.public', { count: shown.length });
    }
    return shown.length === board.publicRows.length
        ? t('leaderboard.models.compare')
        : t('leaderboard.models.compareCount', { count: shown.length });
});

const noteTitle = computed(() => {
    const { trackName, className } = board.selectionTitle;
    if (board.degradation === 'overall') {
        return `${trackName}${BULLET}${t('leaderboard.filters.overall')}`;
    }
    return className ? `${trackName}${BULLET}${className}` : trackName;
});

const TRACK_NOTES = {
    'ssi+ssb': 'leaderboard.note.track.both',
    ssi: 'leaderboard.note.track.ssi',
    ssb: 'leaderboard.note.track.ssb',
    smb: 'leaderboard.note.track.smb',
    lr: 'leaderboard.note.track.lr',
} as const satisfies Record<TrackFilter, string>;

// The sentence on the degradation class. Noise has its own; the others name the class.
const degradationNote = computed(() => {
    const count = board.datasetOptions?.degradations.length ?? 0;
    const { className } = board.selectionTitle;
    if (board.degradation === 'overall') {
        return [t('leaderboard.note.overall', { count })];
    }
    if (className === null) {
        return [];
    }
    const sentence =
        board.degradation === 'noise'
            ? t('leaderboard.note.noise')
            : t('leaderboard.note.class', { name: className });
    return [sentence, t('leaderboard.note.overallHint', { count })];
});

const noteText = computed(() => [t(TRACK_NOTES[board.track]), ...degradationNote.value].join(' '));
</script>

<style scoped lang="scss">
.leaderboard-view {
    gap: var(--or-space-24);

    &__state {
        gap: var(--or-space-8);
        padding: var(--or-space-32) var(--or-space-12);
    }

    // The rows of the last selection stay, dimmed, while the next ones load
    &__table--loading {
        opacity: 0.5;
    }
}
</style>
