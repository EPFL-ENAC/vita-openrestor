<template>
    <section
        class="arena-stage column no-wrap bg-surface rounded-xl"
        data-arena-keys
        :aria-label="t('arena.stage.label')"
    >
        <div class="arena-stage__ruler row no-wrap" aria-hidden="true">
            <div class="col row no-wrap justify-between text-mono-sm text-tertiary">
                <span v-for="tick in ticks" :key="tick">{{ tick }}</span>
            </div>
            <div v-if="arena.reveal" class="arena-stage__metrics-space" />
        </div>

        <div class="arena-stage__lanes column no-wrap">
            <arena-lane
                v-for="item in laneItems"
                :key="item.lane"
                :lane="item.lane"
                :selected="item.lane === arena.lane"
                :title="item.title"
                :version="item.version"
                :meta="item.meta"
                :keys="item.keys"
                :peaks="item.peaks"
                :progress="arena.progress"
                :seek-label="seekLabel"
                :value-text="positionText"
                :show-metrics="arena.reveal !== null"
                :revealed="item.revealed"
                @select="arena.selectLane(item.lane)"
                @seek="(fraction) => arena.seek(fraction)"
            />
        </div>

        <p class="arena-stage__note row no-wrap items-start text-body-sm text-tertiary">
            <app-icon name="info" :size="14" class="arena-stage__note-icon" />
            <span class="col">{{ note }}</span>
        </p>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import ArenaLane from 'components/arena/ArenaLane.vue';
import { useArenaStore } from 'src/stores/arena';
import type { ArenaLane as LaneId, RevealVersion } from 'src/types/arena';
import { formatClock } from 'src/utils/time';

// The timeline of the comparison: a ruler, one lane for each source, and a note about what
// the waveforms show
const TICK_COUNT = 7;
// Keys that select a lane, as the key caps show them
const LANE_KEYS: Record<LaneId, string[]> = { input: ['I'], a: ['A', '←'], b: ['B', '→'] };

const { t } = useI18n();
const arena = useArenaStore();

interface LaneItem {
    lane: LaneId;
    title: string;
    version: string | undefined;
    meta: string;
    keys: string[];
    peaks: number[];
    revealed: RevealVersion | undefined;
}

const ticks = computed(() =>
    Array.from({ length: TICK_COUNT }, (_, i) =>
        formatClock((i * arena.duration) / (TICK_COUNT - 1)),
    ),
);

// Line under the name of a lane while the vote is blind
function listeningMeta(lane: LaneId): string {
    const seconds = arena.heard[lane];
    const time = formatClock(seconds);
    if (lane === arena.lane && arena.isPlaying) {
        return t('arena.lane.playing', { time });
    }
    if (lane === 'input') {
        return t('arena.lane.inputHint');
    }
    if (seconds < 1) {
        return t('arena.lane.notHeard');
    }
    return t('arena.lane.heard', { time });
}

function blindItem(lane: LaneId, peaks: number[]): LaneItem {
    return {
        lane,
        title: t(`arena.lane.${lane}`),
        version: undefined,
        meta: listeningMeta(lane),
        keys: LANE_KEYS[lane],
        peaks,
        revealed: undefined,
    };
}

function revealedItem(lane: LaneId): LaneItem {
    const reveal = arena.reveal;
    if (!reveal) {
        throw new Error('The round is not revealed');
    }
    if (lane === 'input') {
        return {
            lane,
            title: t('arena.lane.input'),
            version: undefined,
            meta: t('arena.lane.inputReveal'),
            keys: [],
            peaks: reveal.peaks.input,
            revealed: undefined,
        };
    }
    const version = reveal.versions[lane];
    return {
        lane,
        title: version.model,
        version: version.version,
        meta:
            reveal.choice === lane
                ? t('arena.lane.yourPick', { team: version.team })
                : version.team,
        keys: [],
        peaks: reveal.peaks[lane],
        revealed: version,
    };
}

const laneItems = computed<LaneItem[]>(() => {
    const round = arena.round;
    if (!round) {
        return [];
    }
    return arena.lanes.map((lane) =>
        arena.reveal ? revealedItem(lane) : blindItem(lane, round.peaks),
    );
});

const note = computed(() =>
    arena.reveal ? t('arena.stage.revealNote') : t('arena.stage.blindNote'),
);

// The waveforms seek once the clip is in the player
const seekLabel = computed(() => (arena.isLoaded ? t('player.seek') : undefined));
const positionText = computed(() =>
    t('player.position', {
        current: formatClock(arena.position),
        total: formatClock(arena.duration),
    }),
);
</script>

<style scoped lang="scss">
.arena-stage {
    gap: var(--or-space-12);
    padding: var(--or-space-20);

    // Same columns as a lane: the ticks sit above the waveforms
    &__ruler {
        gap: var(--or-space-20);
        padding-left: 210px;
        padding-right: var(--or-space-20);
    }

    &__metrics-space {
        flex-shrink: 0;
        width: 170px;
    }

    &__lanes {
        gap: var(--or-space-8);
    }

    &__note {
        gap: var(--or-space-8);
        padding: var(--or-space-4) var(--or-space-20) 0;
    }

    &__note-icon {
        margin-top: var(--or-space-2);
    }
}
</style>
