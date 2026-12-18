import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { fetchLeaderboard, fetchLeaderboardOptions, restoredAudioUrl } from 'src/api/leaderboard';
import { usePlayerStore, type PlayerTrack } from 'src/stores/player';
import { TRACKS, datasetById, type DatasetId } from 'src/constants/datasets';
import { peaksFor } from 'src/utils/waveform';
import type {
    LeaderboardBoard,
    LeaderboardOptions,
    LeaderboardRow,
    LeaderboardScope,
    LeaderboardSort,
    TrackFilter,
} from 'src/types/leaderboard';

// Two no-break spaces around the bullet, as the design writes "A  •  B"
const BULLET = '\u00a0\u00a0•\u00a0\u00a0';

// The clip of one row of a board, for the global player.
// The id tells which selection and which version play, so the row can show its state.
export function rowTrack(board: LeaderboardBoard, row: LeaderboardRow): PlayerTrack {
    const { dataset, track, degradation } = board.query;
    const id = `leaderboard/${dataset}/${track}/${degradation}/${row.versionId}`;
    return {
        id,
        title: `${row.model} ${row.versionLabel}${BULLET}${board.clip.title}`,
        subtitle: `${board.clip.source}${BULLET}${board.clip.licence}`,
        sources: [
            { key: 'input', url: board.clip.inputUrl },
            { key: 'restored', url: restoredAudioUrl(dataset, row.versionId, board.clip.id) },
        ],
        peaks: peaksFor(id),
        docked: true,
    };
}

// The leaderboard of the Leaderboard page (scope public) and of Studio · My leaderboard
// (scope workspace). Both pages share the filters, so a switch between them keeps the
// selection.
export const useLeaderboardStore = defineStore('leaderboard', () => {
    const player = usePlayerStore();

    const options = ref<LeaderboardOptions | null>(null);
    const board = ref<LeaderboardBoard | null>(null);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const scope = ref<LeaderboardScope>('public');
    const dataset = ref<DatasetId>('synthetic-simple');
    const track = ref<TrackFilter>('ssb');
    const degradation = ref('noise');
    const latestOnly = ref(false);
    const find = ref('');
    const sort = ref<LeaderboardSort>({ key: 'preference', descending: true });
    // Keys of the metric columns that show. null: the default columns.
    const chosenMetrics = ref<string[] | null>(null);
    // Public board: versions picked with "Compare models". null: every version.
    const compared = ref<string[] | null>(null);
    // Workspace board: public versions next to the researcher's own. null: the default ones.
    const workspacePublic = ref<string[] | null>(null);

    let requestId = 0;

    const datasetOptions = computed(
        () => options.value?.datasets.find((d) => d.id === dataset.value) ?? null,
    );

    const visibleMetrics = computed(() => {
        if (!options.value || !datasetOptions.value?.hasMetrics) {
            return [];
        }
        const chosen = chosenMetrics.value;
        return options.value.metrics.filter((metric) =>
            chosen ? chosen.includes(metric.key) : metric.defaultVisible,
        );
    });

    // Rows of the other researchers on the board: what "Compare models" and "Public models"
    // choose from
    const publicRows = computed(() =>
        (board.value?.rows ?? []).filter((row) => row.visibility === 'public'),
    );

    // Ids of the public rows that show
    const shownPublic = computed(() => {
        if (scope.value === 'workspace') {
            return workspacePublic.value ?? options.value?.workspaceDefaultPublic ?? [];
        }
        return compared.value ?? publicRows.value.map((row) => row.versionId);
    });

    function sortValue(row: LeaderboardRow): number | null {
        if (sort.value.key === 'preference') {
            return row.rating;
        }
        if (sort.value.key === 'votes') {
            return row.votes;
        }
        return row.metrics[sort.value.key] ?? null;
    }

    // The rows of the table: chosen, found by the Find text, then sorted.
    // A row without a value for the sorted column goes last.
    const rows = computed(() => {
        const text = find.value.trim().toLowerCase();
        const kept = (board.value?.rows ?? []).filter((row) => {
            const chosen = row.visibility !== 'public' || shownPublic.value.includes(row.versionId);
            const name = `${row.model} ${row.versionLabel} ${row.team}`.toLowerCase();
            return chosen && name.includes(text);
        });
        const direction = sort.value.descending ? -1 : 1;
        return [...kept].sort((a, b) => {
            const [x, y] = [sortValue(a), sortValue(b)];
            if (x === null || y === null) {
                return (x === null ? 1 : 0) - (y === null ? 1 : 0);
            }
            return (x - y) * direction;
        });
    });

    // Title of the selection: "Synthetic Simple Blind • Noise"
    const selectionTitle = computed(() => {
        const trackName =
            TRACKS.find((t) => t.id === track.value)?.name ?? datasetById(dataset.value).name;
        const className = datasetOptions.value?.degradations.find(
            (d) => d.id === degradation.value,
        )?.name;
        return { trackName, className: className ?? null };
    });

    async function load() {
        const id = ++requestId;
        loading.value = true;
        error.value = null;
        try {
            options.value ??= await fetchLeaderboardOptions();
            const data = await fetchLeaderboard({
                scope: scope.value,
                dataset: dataset.value,
                track: track.value,
                degradation: degradation.value,
                latestOnly: latestOnly.value,
            });
            // Ignore an answer that arrives after a newer selection
            if (id === requestId) {
                board.value = data;
            }
        } catch (e: unknown) {
            if (id === requestId) {
                board.value = null;
                error.value = e instanceof Error ? e.message : String(e);
            }
        } finally {
            if (id === requestId) {
                loading.value = false;
            }
        }
    }

    // A page calls this when it opens
    function open(next: LeaderboardScope) {
        scope.value = next;
        return load();
    }

    // A dataset has its own tracks and classes: the selection goes to its defaults
    function setDataset(id: DatasetId) {
        const next = options.value?.datasets.find((d) => d.id === id);
        if (!next) {
            throw new Error(`Unknown dataset "${id}"`);
        }
        dataset.value = id;
        track.value = next.defaultTrack;
        degradation.value = next.defaultDegradation ?? 'all';
        return load();
    }

    function setTrack(next: TrackFilter) {
        track.value = next;
        return load();
    }

    function setDegradation(next: string) {
        degradation.value = next;
        return load();
    }

    function setLatestOnly(next: boolean) {
        latestOnly.value = next;
        return load();
    }

    function setVisibleMetrics(keys: string[]) {
        chosenMetrics.value = keys;
        // A sorted column that goes away gives the order back to the preference rating
        if (!['preference', 'votes', ...keys].includes(sort.value.key)) {
            sort.value = { key: 'preference', descending: true };
        }
    }

    function setShownPublic(ids: string[]) {
        if (scope.value === 'workspace') {
            workspacePublic.value = ids;
        } else {
            compared.value = ids;
        }
    }

    // Sort by a column. The first click puts the best value first, the next click reverses.
    function sortBy(key: string) {
        const metric = options.value?.metrics.find((m) => m.key === key);
        const bestFirst = metric?.direction !== 'lower';
        sort.value =
            sort.value.key === key
                ? { key, descending: !sort.value.descending }
                : { key, descending: bestFirst };
    }

    function isLoaded(row: LeaderboardRow): boolean {
        return board.value !== null && player.track?.id === rowTrack(board.value, row).id;
    }

    function isPlaying(row: LeaderboardRow): boolean {
        return isLoaded(row) && player.isPlaying;
    }

    // Play a row's restoration of the Test clip, or pause it when it plays.
    // The skip buttons of the player bar move through the rows of the table.
    async function play(row: LeaderboardRow) {
        if (!board.value) {
            throw new Error('Leaderboard not loaded');
        }
        if (isLoaded(row)) {
            await player.toggle();
            return;
        }
        const current = board.value;
        await player.load(
            rowTrack(current, row),
            'restored',
            rows.value.map((r) => rowTrack(current, r)),
        );
    }

    return {
        options,
        board,
        loading,
        error,
        scope,
        dataset,
        track,
        degradation,
        latestOnly,
        find,
        sort,
        datasetOptions,
        visibleMetrics,
        publicRows,
        shownPublic,
        rows,
        selectionTitle,
        load,
        open,
        setDataset,
        setTrack,
        setDegradation,
        setLatestOnly,
        setVisibleMetrics,
        setShownPublic,
        sortBy,
        isLoaded,
        isPlaying,
        play,
    };
});
