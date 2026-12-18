<template>
    <section class="home-leaderboard column no-wrap">
        <div class="row items-end home-leaderboard__head">
            <div class="column no-wrap home-leaderboard__title">
                <h2 class="text-h2">{{ t('home.leaderboard.title') }}</h2>
                <dataset-picker :model-value="dataset" @update:model-value="setDataset" />
                <div class="row items-center home-leaderboard__dataset">
                    <span class="home-leaderboard__about text-body-sm text-secondary">
                        {{ t(`home.leaderboard.about.${dataset}`) }}
                    </span>
                    <router-link
                        :to="{ name: 'datasets' }"
                        class="home-leaderboard__link text-link text-label-md"
                    >
                        {{ t('home.leaderboard.datasetDetails') }}
                        <app-icon name="arrow-right" :size="14" />
                    </router-link>
                </div>
            </div>
            <q-space />
            <router-link
                :to="{ name: 'leaderboard' }"
                class="home-leaderboard__link text-link text-label-md"
            >
                {{ t('home.leaderboard.full') }}
                <app-icon name="arrow-right" :size="14" />
            </router-link>
        </div>

        <div v-if="error" class="home-leaderboard__state column items-start" role="alert">
            <span class="text-label-lg">{{ t('leaderboard.state.error') }}</span>
            <span class="text-body-sm text-secondary">{{ error }}</span>
            <app-button size="sm" :label="t('leaderboard.state.retry')" @click="load" />
        </div>
        <p
            v-else-if="!board"
            class="home-leaderboard__state text-body-md text-secondary"
            role="status"
        >
            {{ t('leaderboard.state.loading') }}
        </p>
        <p
            v-else-if="board.rows.length === 0"
            class="home-leaderboard__state text-body-md text-secondary"
        >
            {{ t('leaderboard.state.empty') }}
        </p>
        <leaderboard-table
            v-else
            variant="preview"
            :rows="board.rows"
            :metrics="metrics"
            :preview-label="previewLabel"
            :is-playing="isPlaying"
            @play="play"
        />
    </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import DatasetPicker from 'components/DatasetPicker.vue';
import LeaderboardTable from 'components/leaderboard/LeaderboardTable.vue';
import { fetchLeaderboard, fetchLeaderboardOptions } from 'src/api/leaderboard';
import { usePlayerStore } from 'src/stores/player';
import { rowTrack } from 'src/stores/leaderboard';
import type { DatasetId } from 'src/constants/datasets';
import type { LeaderboardBoard, LeaderboardOptions, LeaderboardRow } from 'src/types/leaderboard';

// The short leaderboard of the home page: the latest version of each published model on the
// default track and class of a dataset, with one metric (SI-SDR). It keeps its own selection,
// so it does not change the filters of the Leaderboard page.
const PREVIEW_METRIC = 'si_sdr';

const { t } = useI18n();
const player = usePlayerStore();

const options = ref<LeaderboardOptions | null>(null);
const board = ref<LeaderboardBoard | null>(null);
const error = ref<string | null>(null);
const dataset = ref<DatasetId>('synthetic-simple');
let requestId = 0;

const datasetOptions = computed(() => options.value?.datasets.find((d) => d.id === dataset.value));

const metrics = computed(() =>
    datasetOptions.value?.hasMetrics
        ? (options.value?.metrics ?? []).filter((m) => m.key === PREVIEW_METRIC)
        : [],
);

const previewLabel = computed(() => {
    const className = datasetOptions.value?.degradations.find(
        (d) => d.id === datasetOptions.value?.defaultDegradation,
    )?.name;
    return className
        ? t('home.leaderboard.previewClass', { name: className })
        : t('home.leaderboard.preview');
});

async function load() {
    const id = ++requestId;
    error.value = null;
    try {
        options.value ??= await fetchLeaderboardOptions();
        const next = options.value.datasets.find((d) => d.id === dataset.value);
        if (!next) {
            throw new Error(`Unknown dataset "${dataset.value}"`);
        }
        const data = await fetchLeaderboard({
            scope: 'public',
            dataset: next.id,
            track: next.defaultTrack,
            degradation: next.defaultDegradation ?? 'all',
            latestOnly: true,
        });
        if (id === requestId) {
            board.value = data;
        }
    } catch (e: unknown) {
        if (id === requestId) {
            error.value = e instanceof Error ? e.message : String(e);
        }
    }
}

function setDataset(id: DatasetId) {
    dataset.value = id;
    return load();
}

function isLoaded(row: LeaderboardRow): boolean {
    return board.value !== null && player.track?.id === rowTrack(board.value, row).id;
}

function isPlaying(row: LeaderboardRow): boolean {
    return isLoaded(row) && player.isPlaying;
}

// A row plays in the player bar; the skip buttons move through the rows of this table
async function play(row: LeaderboardRow) {
    const current = board.value;
    if (!current) {
        throw new Error('Leaderboard not loaded');
    }
    if (isLoaded(row)) {
        await player.toggle();
        return;
    }
    await player.load(
        rowTrack(current, row),
        'restored',
        current.rows.map((r) => rowTrack(current, r)),
    );
}

onMounted(load);
</script>

<style scoped lang="scss">
.home-leaderboard {
    gap: var(--or-space-20);

    &__head {
        gap: var(--or-space-16);
    }

    &__title {
        gap: var(--or-space-12);
    }

    &__dataset {
        gap: var(--or-space-12);
    }

    &__about {
        max-width: 538px;
    }

    &__link {
        display: inline-flex;
        align-items: center;
        gap: var(--or-space-4);
        white-space: nowrap;
    }

    &__state {
        gap: var(--or-space-8);
        padding: var(--or-space-32) 0;
    }
}
</style>
