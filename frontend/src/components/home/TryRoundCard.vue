<template>
    <section
        ref="card"
        class="try-round column no-wrap bg-surface border-subtle rounded-xl"
        :aria-label="t('home.round.label')"
    >
        <div class="row no-wrap items-center try-round__head">
            <play-button size="lg" :playing="playing" @click="togglePlay" />
            <div class="column no-wrap try-round__title">
                <span class="text-overline text-accent">{{ t('home.round.overline') }}</span>
                <h2 class="text-h3">{{ round.title }}</h2>
                <span class="text-body-sm text-secondary">{{ meta }}</span>
            </div>
            <q-space />
            <span class="row no-wrap items-center try-round__hidden text-body-sm text-secondary">
                <app-icon name="eye-off" :size="16" />
                {{ t('home.round.namesHidden') }}
            </span>
        </div>

        <div
            class="column no-wrap try-round__lanes"
            role="radiogroup"
            :aria-label="t('home.round.versions')"
        >
            <try-round-lane
                v-for="lane in LANES"
                :key="lane.source"
                :source="lane.source"
                :label="t(lane.labelKey)"
                :selected="lane.source === selected"
                :playing="playing"
                :peaks="peaks"
                :progress="progress"
                :duration="duration"
                @select="select(lane.source)"
            />
            <div
                class="try-round__ruler row no-wrap justify-between text-mono-sm text-tertiary"
                aria-hidden="true"
            >
                <span v-for="mark in marks" :key="mark">{{ mark }}</span>
            </div>
        </div>

        <div class="row no-wrap items-center try-round__keys">
            <span class="text-overline text-tertiary">{{ t('home.round.keyboard') }}</span>
            <span class="row no-wrap items-center try-round__key text-body-sm text-secondary">
                <kbd-key label="↑" />
                <kbd-key label="↓" />
                {{ t('home.round.switchTrack') }}
            </span>
            <span class="row no-wrap items-center try-round__key text-body-sm text-secondary">
                <kbd-key :label="t('home.round.keySpace')" />
                {{ t('home.round.playPause') }}
            </span>
            <span class="row no-wrap items-center try-round__key text-body-sm text-secondary">
                <kbd-key :label="t('home.round.keyEnter')" />
                {{ t('home.round.confirm') }}
            </span>
        </div>

        <div class="row items-center try-round__ballot border-top-subtle">
            <span class="text-h4">{{ t('home.round.question') }}</span>
            <q-space />
            <vote-button
                v-for="vote in VOTES"
                :key="vote.choice"
                :choice="vote.choice"
                :label="t(vote.labelKey)"
                :shortcut="vote.shortcut"
                :selected="pick === vote.choice"
                @click="pick = vote.choice"
            />
            <app-button
                class="try-round__arena"
                variant="neutral"
                icon="arrow-right"
                :label="pick ? t('home.round.submitArena') : t('home.round.openArena')"
                :shortcut="t('home.round.keyEnter')"
                @click="openArena"
            />
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import KbdKey from 'components/KbdKey.vue';
import PlayButton from 'components/PlayButton.vue';
import VoteButton from 'components/VoteButton.vue';
import TryRoundLane from 'components/home/TryRoundLane.vue';
import { useArenaStore } from 'src/stores/arena';
import { usePlayerStore, type PlayerTrack } from 'src/stores/player';
import { formatClock } from 'src/utils/time';
import { peaksFor } from 'src/utils/waveform';
import type { ArenaChoice } from 'src/types/arena';
import type { TryRound } from 'src/types/home';

// "Try one round": the same recording in three versions, played here on the page (not in the
// player bar). The listener switches lanes with a click or the keys. A pick (a click or the
// keys 1, 2 and 3) turns "Open the Arena" into "Submit and continue to the Arena". Enter or
// that button then opens the Arena, which sends the pick as the first vote and reveals the pair.
const props = defineProps<{
    round: TryRound;
}>();

type Lane = 'input' | 'a' | 'b';

const LANES = [
    { source: 'input', labelKey: 'home.round.input' },
    { source: 'a', labelKey: 'home.round.restorationA' },
    { source: 'b', labelKey: 'home.round.restorationB' },
] as const;

const VOTES = [
    { choice: 'a', labelKey: 'home.round.aBetter', shortcut: '1' },
    { choice: 'tie', labelKey: 'home.round.tie', shortcut: '3' },
    { choice: 'b', labelKey: 'home.round.bBetter', shortcut: '2' },
] as const;

// Seconds between two marks of the ruler
const RULER_STEP = 5;
// Two no-break spaces around the bullet, as the design writes "A  •  B"
const BULLET = '\u00a0\u00a0•\u00a0\u00a0';

const { t } = useI18n();
const router = useRouter();
const player = usePlayerStore();
const arena = useArenaStore();

const card = ref<HTMLElement | null>(null);
// The keys of the card work once the listener uses the card (a click or focus inside it),
// until they use another part of the page. Before that, the keys scroll the page as usual.
const keysActive = ref(false);

// The listener's pick, set with a click or the keys 1, 2 and 3. Enter sends it.
const pick = ref<ArenaChoice | null>(null);
// The lane chosen before the first play
const chosen = ref<Lane>('a');

const trackId = computed(() => `home/${props.round.id}`);
const loaded = computed(() => player.track?.id === trackId.value);
const playing = computed(() => loaded.value && player.isPlaying);
const progress = computed(() => (loaded.value ? player.progress : 0));
const selected = computed<Lane>(() => {
    const key = player.sourceKey;
    return loaded.value && (key === 'input' || key === 'a' || key === 'b') ? key : chosen.value;
});
// Blind: every lane shows the same picture, so it cannot give the answer away
const peaks = computed(() => peaksFor(trackId.value));
const duration = computed(() => formatClock(props.round.durationSeconds));
const marks = computed(() =>
    Array.from({ length: props.round.durationSeconds / RULER_STEP + 1 }, (_, i) =>
        formatClock(i * RULER_STEP),
    ),
);
const meta = computed(() =>
    [
        props.round.artist,
        props.round.licence,
        t('home.round.versionsNote', { seconds: props.round.durationSeconds }),
    ].join(BULLET),
);

function track(): PlayerTrack {
    return {
        id: trackId.value,
        title: props.round.title,
        subtitle: `${props.round.artist}${BULLET}${props.round.licence}`,
        sources: [
            { key: 'input', url: props.round.audio.input },
            { key: 'a', url: props.round.audio.a },
            { key: 'b', url: props.round.audio.b },
        ],
        peaks: peaks.value,
        docked: false,
        // The clip loops, as the steps of the page say
        loops: true,
    };
}

async function togglePlay() {
    if (loaded.value) {
        await player.toggle();
        return;
    }
    await player.load(track(), chosen.value);
}

async function select(lane: Lane) {
    chosen.value = lane;
    if (loaded.value) {
        await player.setSource(lane);
    }
}

// With a pick, the Arena opens on this round and sends the pick as its first vote
async function openArena() {
    if (pick.value) {
        arena.queueVote(props.round.id, pick.value);
    }
    await router.push({ name: 'arena' });
}

const ORDER: Lane[] = ['input', 'a', 'b'];

// The lanes take no focus, so the card follows where the listener clicks or tabs
function onPointerOrFocus(event: Event) {
    keysActive.value = event.target instanceof Node && card.value?.contains(event.target) === true;
}

// The keys of the card. Ignored while the visitor types in a field or presses a button.
function onKeydown(event: KeyboardEvent) {
    if (!keysActive.value || event.metaKey || event.ctrlKey || event.altKey) {
        return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('input, textarea, select, button, a, [contenteditable="true"]')) {
        return;
    }
    const index = ORDER.indexOf(selected.value);
    const keys: Record<string, () => Promise<void> | void> = {
        ArrowUp: () => select(ORDER[Math.max(0, index - 1)] ?? 'input'),
        ArrowDown: () => select(ORDER[Math.min(ORDER.length - 1, index + 1)] ?? 'b'),
        ' ': togglePlay,
        '1': () => void (pick.value = 'a'),
        '2': () => void (pick.value = 'b'),
        '3': () => void (pick.value = 'tie'),
        Enter: openArena,
    };
    const action = keys[event.key];
    if (!action) {
        return;
    }
    event.preventDefault();
    void action();
}

onMounted(() => {
    window.addEventListener('keydown', onKeydown);
    window.addEventListener('pointerdown', onPointerOrFocus);
    window.addEventListener('focusin', onPointerOrFocus);
});
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown);
    window.removeEventListener('pointerdown', onPointerOrFocus);
    window.removeEventListener('focusin', onPointerOrFocus);
    // The clip belongs to this card: leaving the page stops it
    if (loaded.value) {
        player.unload();
    }
});
</script>

<style scoped lang="scss">
.try-round {
    gap: var(--or-space-24);
    padding: var(--or-space-32);

    &__head {
        gap: var(--or-space-20);
    }

    &__title {
        gap: var(--or-space-4);
    }

    &__hidden {
        gap: var(--or-space-8);
    }

    &__lanes {
        gap: var(--or-space-4);
    }

    // Starts under the waveforms: lane padding, tag, label and their gaps
    &__ruler {
        max-width: calc(166px + 880px);
        padding: var(--or-space-8) 0 0 166px;
    }

    &__keys {
        gap: var(--or-space-20);
    }

    &__key {
        gap: var(--or-space-4);
    }

    &__ballot {
        gap: var(--or-space-12);
        padding-top: var(--or-space-20);
    }

    &__arena {
        margin-left: var(--or-space-8);
    }
}
</style>
