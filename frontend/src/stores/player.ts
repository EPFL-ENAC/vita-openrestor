import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

// The versions of a clip a listener can switch between. Which ones a clip has depends on the
// page: input and restored on the leaderboard, clean and degraded on the datasets page,
// input, a and b in the Arena.
export type SourceKey = 'input' | 'restored' | 'clean' | 'degraded' | 'a' | 'b';

export interface PlayerSource {
    key: SourceKey;
    url: string;
}

export interface PlayerTrack {
    id: string;
    // First line of the player bar: "Harmonia v2.0 • Test clip 188f4c"
    title: string;
    // Second line: "Free Music Archive • CC BY"
    subtitle: string;
    // In the order the source switch shows them
    sources: PlayerSource[];
    // Waveform peaks, 0..1
    peaks: number[];
    // true: the player bar at the bottom of the window shows the clip.
    // false: the clip has its own player on the page (home, datasets, Arena).
    docked: boolean;
    // true: the clip repeats until the listener answers (home round, Arena). The loop is the
    // clip's and not the listener's: it goes off again when another clip replaces this one.
    loops?: boolean;
}

// Global audio player. The audio element lives here, so only one clip plays at a time and
// playback continues from page to page.
export const usePlayerStore = defineStore('player', () => {
    const audio = new Audio();

    const track = ref<PlayerTrack | null>(null);
    const sourceKey = ref<SourceKey | null>(null);
    // The list the clip came from: the skip buttons move inside it
    const queue = ref<PlayerTrack[]>([]);
    const isPlaying = ref(false);
    const currentTime = ref(0);
    const duration = ref(0);
    const muted = ref(false);
    const loop = ref(false);
    // The last time the browser refused to play a clip (autoplay blocked, file missing).
    // The layout shows it to the listener.
    const playError = ref<Error | null>(null);

    const progress = computed(() => (duration.value > 0 ? currentTime.value / duration.value : 0));
    const queueIndex = computed(() => queue.value.findIndex((t) => t.id === track.value?.id));
    const hasPrevious = computed(() => queueIndex.value > 0);
    const hasNext = computed(
        () => queueIndex.value !== -1 && queueIndex.value < queue.value.length - 1,
    );

    // Where to seek once the current source has loaded, after a source switch. One value for
    // the whole store, so a newer switch or a new track replaces it instead of adding a
    // second seek that runs later.
    let pendingSeek: number | null = null;

    // During a source switch the new source reports 0 until it has loaded: the position stays
    // where it was, so the waveforms do not empty for a moment
    audio.addEventListener('timeupdate', () => {
        if (pendingSeek === null) {
            currentTime.value = audio.currentTime;
        }
    });
    audio.addEventListener('loadedmetadata', () => {
        duration.value = audio.duration;
        if (pendingSeek !== null) {
            audio.currentTime = pendingSeek;
            pendingSeek = null;
        }
    });
    audio.addEventListener('play', () => (isPlaying.value = true));
    audio.addEventListener('pause', () => (isPlaying.value = false));

    // An interrupted play is normal: a newer clip or version took its place, and it plays.
    // Any other refusal goes to `playError`, so a caller that does not wait still reports it.
    async function play() {
        try {
            await audio.play();
        } catch (e: unknown) {
            if (e instanceof DOMException && e.name === 'AbortError') {
                return;
            }
            playError.value = e instanceof Error ? e : new Error(String(e));
        }
    }

    function urlFor(next: PlayerTrack, key: SourceKey): string {
        const source = next.sources.find((s) => s.key === key);
        if (!source) {
            throw new Error(`Clip "${next.id}" has no "${key}" version`);
        }
        return source.url;
    }

    // Load a clip and play it. `key` is the version to start with (the last one of the clip
    // by default: the restored or degraded version). `list` is the list the skip buttons use.
    async function load(next: PlayerTrack, key?: SourceKey, list: PlayerTrack[] = [next]) {
        const startKey = key ?? next.sources[next.sources.length - 1]?.key;
        if (startKey === undefined) {
            throw new Error(`Clip "${next.id}" has no audio`);
        }
        if (next.loops) {
            setLoop(true);
        } else if (track.value?.loops) {
            setLoop(false);
        }
        track.value = next;
        queue.value = list;
        sourceKey.value = startKey;
        currentTime.value = 0;
        duration.value = 0;
        // A new clip starts at 0, not where a previous switch meant to go
        pendingSeek = null;
        audio.src = urlFor(next, startKey);
        await play();
    }

    async function toggle() {
        if (audio.paused) {
            await play();
        } else {
            audio.pause();
        }
    }

    function pause() {
        audio.pause();
    }

    // Stop and forget the clip: the player bar closes
    function unload() {
        if (track.value?.loops) {
            setLoop(false);
        }
        audio.pause();
        audio.removeAttribute('src');
        track.value = null;
        queue.value = [];
        sourceKey.value = null;
        currentTime.value = 0;
        duration.value = 0;
        pendingSeek = null;
    }

    function seek(fraction: number) {
        if (duration.value <= 0) {
            return;
        }
        const target = Math.min(1, Math.max(0, fraction)) * duration.value;
        // During a source switch, the new source goes to this position once it has loaded
        if (pendingSeek !== null) {
            pendingSeek = target;
            currentTime.value = target;
            return;
        }
        audio.currentTime = target;
    }

    // Switch to another version of the clip at the same position
    async function setSource(key: SourceKey) {
        if (!track.value) {
            throw new Error('No clip loaded');
        }
        if (key === sourceKey.value) {
            return;
        }
        // While a previous switch is still loading, its source is at 0: keep its position
        const position = pendingSeek ?? audio.currentTime;
        const wasPlaying = !audio.paused;
        sourceKey.value = key;
        pendingSeek = position;
        currentTime.value = position;
        audio.src = urlFor(track.value, key);
        if (wasPlaying) {
            await play();
        }
    }

    // Move to the clip before or after the current one in the list, in the same version
    // when the clip has it
    async function skip(step: -1 | 1) {
        const next = queue.value[queueIndex.value + step];
        if (queueIndex.value === -1 || !next) {
            return;
        }
        const key = next.sources.some((s) => s.key === sourceKey.value)
            ? (sourceKey.value ?? undefined)
            : undefined;
        await load(next, key, queue.value);
    }

    function toggleMute() {
        muted.value = !muted.value;
        audio.muted = muted.value;
    }

    function toggleLoop() {
        loop.value = !loop.value;
        audio.loop = loop.value;
    }

    function setLoop(value: boolean) {
        loop.value = value;
        audio.loop = value;
    }

    return {
        track,
        sourceKey,
        queue,
        isPlaying,
        currentTime,
        duration,
        progress,
        muted,
        loop,
        playError,
        hasPrevious,
        hasNext,
        load,
        toggle,
        pause,
        unload,
        seek,
        setSource,
        skip,
        toggleMute,
        toggleLoop,
        setLoop,
    };
});
