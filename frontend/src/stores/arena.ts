import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import {
    confirmVote,
    fetchArenaSession,
    fetchListenerStudy,
    fetchNextRound,
    fetchRound,
    sendStudyChoice,
} from 'src/api/arena';
import { usePlayerStore, type PlayerTrack } from 'src/stores/player';
import type {
    ArenaChoice,
    ArenaLane,
    ArenaReveal,
    ArenaRound,
    ArenaSession,
    ComparisonSetup,
    ListenerStudy,
} from 'src/types/arena';

// Seconds of A and of B a listener needs before a vote, when the setup asks for it
export const SHORT_LISTEN_SECONDS = 1;

// The public Arena starts with every option on
const PUBLIC_SETUP: ComparisonSetup = { playInput: true, allowTie: true, shortListen: true };
// The public Arena keeps the listening check on: a vote counts for the leaderboard.
// The server must still refuse a public vote that comes before it.
const PUBLIC_LOCKED: (keyof ComparisonSetup)[] = ['shortListen'];

function nothingHeard(): Record<ArenaLane, number> {
    return { input: 0, a: 0, b: 0 };
}

// One blind comparison at a time: the public Arena (vote, then reveal, then the next pair)
// or a listening study (vote after vote, no reveal). The clip plays through the global
// player, with one source for each lane.
export const useArenaStore = defineStore('arena', () => {
    const player = usePlayerStore();

    const mode = ref<'public' | 'study'>('public');
    const session = ref<ArenaSession | null>(null);
    const study = ref<ListenerStudy | null>(null);
    const round = ref<ArenaRound | null>(null);
    // Set once the vote of the round is confirmed (public Arena only)
    const reveal = ref<ArenaReveal | null>(null);
    const setup = ref<ComparisonSetup>({ ...PUBLIC_SETUP });
    const loudnessMatched = ref(true);

    // The lane that plays, the answer picked (not confirmed yet) and the seconds heard
    const lane = ref<ArenaLane>('a');
    const choice = ref<ArenaChoice | null>(null);
    const heard = ref(nothingHeard());
    // A vote is on its way to the server
    const sending = ref(false);
    // A vote cast on the home page. The Arena sends it when it opens, as the first vote.
    const queuedVote = ref<{ roundId: string; choice: ArenaChoice } | null>(null);
    // Counts the calls to openPublic and openStudy. An answer that arrives after a newer
    // call changes nothing: the newer call owns the state.
    let openCount = 0;

    const track = computed<PlayerTrack | null>(() => {
        const current = round.value;
        if (!current) {
            return null;
        }
        return {
            // The number too: a study can show the same clip again in a later comparison
            id: `arena/${mode.value}/${current.number}/${current.id}`,
            title: current.clip.title,
            subtitle: current.clip.artist,
            sources: [
                { key: 'input', url: current.audio.input },
                { key: 'a', url: current.audio.a },
                { key: 'b', url: current.audio.b },
            ],
            peaks: current.peaks,
            docked: false,
            // The clip repeats until the listener answers
            loops: true,
        };
    });

    // The clip is in the player (it loads on the first play, after a click or a key)
    const isLoaded = computed(() => track.value !== null && player.track?.id === track.value.id);
    const isPlaying = computed(() => isLoaded.value && player.isPlaying);
    const position = computed(() => (isLoaded.value ? player.currentTime : 0));
    const duration = computed(() => {
        if (isLoaded.value && player.duration > 0) {
            return player.duration;
        }
        return round.value?.clip.durationSeconds ?? 0;
    });
    const progress = computed(() => (duration.value > 0 ? position.value / duration.value : 0));

    // The reveal is a free review: the input is always there
    const lanes = computed<ArenaLane[]>(() =>
        setup.value.playInput || reveal.value ? ['input', 'a', 'b'] : ['a', 'b'],
    );

    function hasHeard(target: 'a' | 'b'): boolean {
        return heard.value[target] >= SHORT_LISTEN_SECONDS;
    }
    const canVote = computed(() => !setup.value.shortListen || (hasHeard('a') && hasHeard('b')));
    const studyFinished = computed(() => study.value !== null && study.value.comparison === null);
    const canConfirm = computed(
        () =>
            choice.value !== null &&
            canVote.value &&
            !sending.value &&
            !reveal.value &&
            !studyFinished.value,
    );

    // Count the seconds heard on the lane that plays. A jump (a seek, the clip starting
    // again) is not listening time.
    watch(
        () => player.currentTime,
        (now, before) => {
            const step = now - before;
            if (isPlaying.value && step > 0 && step < 1) {
                heard.value[lane.value] += step;
            }
        },
    );

    function stopClip() {
        if (isLoaded.value) {
            player.unload();
        }
    }

    function startRound(next: ArenaRound | null) {
        stopClip();
        round.value = next;
        reveal.value = null;
        lane.value = 'a';
        choice.value = null;
        heard.value = nothingHeard();
    }

    // Keep a vote of the home page for the Arena to send when it opens
    function queueVote(roundId: string, picked: ArenaChoice) {
        queuedVote.value = { roundId, choice: picked };
    }

    async function openPublic() {
        const request = ++openCount;
        mode.value = 'public';
        study.value = null;
        setup.value = { ...PUBLIC_SETUP };
        startRound(null);
        const queued = queuedVote.value;
        queuedVote.value = null;
        const [nextSession, nextRound] = await Promise.all([
            fetchArenaSession(),
            queued ? fetchRound(queued.roundId) : fetchNextRound(),
        ]);
        if (request !== openCount) {
            return;
        }
        session.value = nextSession;
        startRound(nextRound);
        if (!queued) {
            return;
        }
        // The listener heard the clip on the home page, so the vote skips the listening
        // check. The round shows with the pick while the vote is sent, then the reveal.
        choice.value = queued.choice;
        sending.value = true;
        try {
            const answer = await confirmVote(nextRound.id, queued.choice);
            if (request === openCount) {
                reveal.value = answer;
            }
        } catch (e: unknown) {
            if (request !== openCount) {
                return;
            }
            // No round, so the page shows the error in place of the comparison
            startRound(null);
            throw e;
        } finally {
            sending.value = false;
        }
    }

    async function openStudy(studyId: string) {
        const request = ++openCount;
        mode.value = 'study';
        session.value = null;
        study.value = null;
        startRound(null);
        const next = await fetchListenerStudy(studyId);
        if (request !== openCount) {
            return;
        }
        study.value = next;
        setup.value = next.setup;
        startRound(next.comparison);
    }

    function isLocked(option: keyof ComparisonSetup): boolean {
        return mode.value === 'public' && PUBLIC_LOCKED.includes(option);
    }

    // Change one option of the setup. A pick or a lane that the new setup no longer allows
    // goes back to the start: no pick, lane A.
    async function setOption(option: keyof ComparisonSetup, value: boolean) {
        if (isLocked(option)) {
            return;
        }
        setup.value[option] = value;
        if (choice.value === 'tie' && !setup.value.allowTie) {
            choice.value = null;
        }
        if (!lanes.value.includes(lane.value)) {
            await selectLane('a');
        }
    }

    async function selectLane(next: ArenaLane) {
        if (!lanes.value.includes(next)) {
            return;
        }
        lane.value = next;
        if (isLoaded.value) {
            await player.setSource(next);
        }
    }

    // The lane above or below the one that plays
    async function stepLane(step: -1 | 1) {
        const order = lanes.value;
        const index = order.indexOf(lane.value);
        const next = order[(index + step + order.length) % order.length];
        if (next) {
            await selectLane(next);
        }
    }

    async function togglePlay() {
        if (!track.value) {
            return;
        }
        if (isLoaded.value) {
            await player.toggle();
            return;
        }
        await player.load(track.value, lane.value);
    }

    function seek(fraction: number) {
        if (isLoaded.value) {
            player.seek(fraction);
        }
    }

    function pick(next: ArenaChoice) {
        if (reveal.value || (next === 'tie' && !setup.value.allowTie)) {
            return;
        }
        choice.value = next;
    }

    // Send the picked answer. The public Arena then reveals the pair; a study goes on to
    // its next comparison.
    async function confirm() {
        const current = round.value;
        const picked = choice.value;
        if (!current || !picked || !canConfirm.value) {
            return;
        }
        sending.value = true;
        try {
            if (mode.value === 'public') {
                reveal.value = await confirmVote(current.id, picked);
                return;
            }
            if (!study.value) {
                throw new Error('No listening study is open');
            }
            const next = await sendStudyChoice(study.value.id, picked);
            study.value = next;
            // After the last answer, the page keeps the comparison behind the closing dialog
            if (next.comparison) {
                startRound(next.comparison);
            } else {
                stopClip();
            }
        } finally {
            sending.value = false;
        }
    }

    async function nextPair() {
        if (mode.value !== 'public' || !reveal.value || sending.value) {
            return;
        }
        sending.value = true;
        try {
            const [nextSession, nextRound] = await Promise.all([
                fetchArenaSession(),
                fetchNextRound(),
            ]);
            session.value = nextSession;
            startRound(nextRound);
        } finally {
            sending.value = false;
        }
    }

    // Called when the listener leaves the Arena
    function leave() {
        stopClip();
    }

    return {
        mode,
        session,
        study,
        round,
        reveal,
        setup,
        loudnessMatched,
        lane,
        choice,
        heard,
        sending,
        isLoaded,
        isPlaying,
        position,
        duration,
        progress,
        lanes,
        canVote,
        canConfirm,
        studyFinished,
        hasHeard,
        queueVote,
        isLocked,
        setOption,
        openPublic,
        openStudy,
        selectLane,
        stepLane,
        togglePlay,
        seek,
        pick,
        confirm,
        nextPair,
        leave,
    };
});
