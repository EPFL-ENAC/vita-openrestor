<template>
    <div class="leaderboard-table__scroll">
        <div
            class="leaderboard-table column no-wrap"
            :class="`leaderboard-table--${variant}`"
            role="table"
            :aria-label="t('leaderboard.table.label')"
            :style="{ '--lb-columns': columns }"
        >
            <!-- Names of the column groups, above the header (full table only) -->
            <div
                v-if="!preview"
                class="leaderboard-table__groups leaderboard-table__grid items-end"
                aria-hidden="true"
            >
                <span class="leaderboard-table__lead" />
                <span
                    v-for="group in groups"
                    :key="group.key"
                    class="leaderboard-table__group border-bottom-strong text-label-sm text-secondary"
                    :style="{ gridColumn: `span ${group.span}` }"
                >
                    {{ t(`leaderboard.group.${group.key}`) }}
                </span>
            </div>

            <div
                class="leaderboard-table__head leaderboard-table__grid items-end border-bottom-default"
                role="row"
            >
                <span class="text-overline text-tertiary" role="columnheader">
                    {{ t('leaderboard.table.rank') }}
                </span>
                <span role="presentation" />
                <span class="text-overline text-tertiary" role="columnheader">
                    {{ t('leaderboard.table.model') }}
                </span>
                <span v-if="preview" class="text-overline text-tertiary" role="columnheader">
                    {{ previewLabel }}
                </span>
                <leaderboard-table-head
                    v-for="column in headColumns"
                    :key="column.key"
                    :label="column.label"
                    :glyph="column.glyph"
                    :sortable="!preview"
                    :sort="sort"
                    :sort-key="column.key"
                    @sort="emit('sort', column.key)"
                />
            </div>

            <leaderboard-table-row
                v-for="row in rows"
                :key="row.versionId"
                :row="row"
                :metrics="metrics"
                :preview="preview"
                :show-visibility="showVisibility"
                :playing="isPlaying(row)"
                @play="emit('play', row)"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import LeaderboardTableHead from 'components/leaderboard/LeaderboardTableHead.vue';
import LeaderboardTableRow from 'components/leaderboard/LeaderboardTableRow.vue';
import type {
    LeaderboardMetric,
    LeaderboardRow,
    LeaderboardSort,
    MetricGroup,
} from 'src/types/leaderboard';

// The leaderboard table. `full` is the table of the Leaderboard page and of Studio · My
// leaderboard: groups of metric columns, sortable headers, the best value of each column on
// a chip. `preview` is the short table of the home page: a waveform column and one metric.
const props = withDefaults(
    defineProps<{
        rows: LeaderboardRow[];
        // The metric columns, in order
        metrics: LeaderboardMetric[];
        variant?: 'full' | 'preview';
        // The sorted column (full table)
        sort?: LeaderboardSort | undefined;
        // "Public", "Published" or "Private" before the team
        showVisibility?: boolean;
        // Header of the waveform column (preview table)
        previewLabel?: string | undefined;
        isPlaying: (row: LeaderboardRow) => boolean;
    }>(),
    { variant: 'full', sort: undefined, showVisibility: false, previewLabel: undefined },
);

const emit = defineEmits<{ sort: [key: string]; play: [row: LeaderboardRow] }>();

const { t } = useI18n();

const UP = '↑';
const DOWN = '↓';

const preview = computed(() => props.variant === 'preview');

// Column widths, from the design. The model column takes the rest.
const columns = computed(() => {
    const metricColumns = props.metrics.map(() => (preview.value ? '90px' : '78px'));
    const fixed = preview.value
        ? ['24px', '32px', 'minmax(140px, 1fr)', '340px', '220px', '90px']
        : ['28px', '32px', 'minmax(180px, 1fr)', '150px', '56px'];
    return [...fixed, ...metricColumns].join(' ');
});

// "Blind listening" covers the preference and votes columns; each metric group covers its
// metrics
const groups = computed(() => {
    const metricGroups: MetricGroup[] = ['similarity', 'perceptual'];
    return [
        { key: 'listening', span: 2 },
        ...metricGroups.map((key) => ({
            key,
            span: props.metrics.filter((metric) => metric.group === key).length,
        })),
    ].filter((group) => group.span > 0);
});

// Headers after the model column. A metric shows which way is better: ↑ higher, ↓ lower.
// The preview table has no sort, so its preference header shows the arrow too.
const headColumns = computed(() => [
    {
        key: 'preference',
        label: t('leaderboard.table.preference'),
        glyph: preview.value ? UP : null,
    },
    { key: 'votes', label: t('leaderboard.table.votes'), glyph: null },
    ...props.metrics.map((metric) => ({
        key: metric.key,
        label: metric.label,
        glyph: metric.direction === 'higher' ? UP : DOWN,
    })),
]);
</script>

<style scoped lang="scss">
// A wide choice of metric columns scrolls sideways inside the page
.leaderboard-table__scroll {
    width: 100%;
    overflow-x: auto;
}

.leaderboard-table {
    min-width: min-content;

    // The header and every row share the column widths. The rows are child components:
    // their root element takes this class from here.
    &__grid {
        display: grid;
        grid-template-columns: var(--lb-columns);
        column-gap: var(--or-space-12);
        padding: var(--or-space-8) var(--or-space-12);
    }

    &__groups {
        padding-top: 0;
        padding-bottom: 0;
    }

    // Empty space above the rank, play and model columns
    &__lead {
        grid-column: span 3;
    }

    &__group {
        padding-bottom: var(--or-space-8);
    }

    &--preview {
        .leaderboard-table__grid {
            column-gap: var(--or-space-16);
            padding: var(--or-space-12) 0;
        }

        .leaderboard-table__head {
            padding-top: 0;
            padding-bottom: var(--or-space-8);
        }
    }
}
</style>
