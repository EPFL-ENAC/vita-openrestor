import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { usePlayerStore, type PlayerTrack } from 'src/stores/player';
import type { ModelCard } from 'src/types/models';
import { peaksFor } from 'src/utils/waveform';

// The two versions of a listening pair
export type PairSource = 'input' | 'restored';

// Plays the listening pairs of a model card in the global player. The clips land in the
// player bar (docked), with the ten clips as the list for its skip buttons. The pair that is
// loaded in the player is the featured pair of the page; before any clip is loaded, it is
// the first one.
export function useModelPlayback(card: () => ModelCard | null) {
    const { t } = useI18n();
    const player = usePlayerStore();

    const tracks = computed<PlayerTrack[]>(() => {
        const current = card();
        if (!current?.result) {
            return [];
        }
        const name = `${current.model} ${current.version}`;
        return current.result.clips.map((clip) => ({
            id: `models/${current.versionId}/${clip.id}`,
            title: t('model.player.title', { name, clip: clip.title }),
            subtitle: t('model.pair.attribution', { source: clip.source, licence: clip.licence }),
            sources: [
                { key: 'input', url: clip.audio.input },
                { key: 'restored', url: clip.audio.restored },
            ],
            peaks: peaksFor(clip.id),
            docked: true,
        }));
    });

    // Index of the clip that the player holds, -1 when it holds none of this card
    const loadedIndex = computed(() =>
        tracks.value.findIndex((track) => track.id === player.track?.id),
    );
    const loaded = computed(() => loadedIndex.value !== -1);
    const featuredIndex = computed(() => Math.max(0, loadedIndex.value));

    // The version picked on the page. Once a clip is loaded, the player is the reference:
    // its own switch in the player bar changes the same choice.
    const pickedSource = ref<PairSource>('restored');
    const source = computed<PairSource>(() => {
        const key = player.sourceKey;
        if (loaded.value && (key === 'input' || key === 'restored')) {
            return key;
        }
        return pickedSource.value;
    });

    const playing = computed(() => loaded.value && player.isPlaying);
    const progress = computed(() => (loaded.value ? player.progress : 0));
    const currentSeconds = computed(() => (loaded.value ? player.currentTime : 0));

    // Play a pair, or pause and resume it when it is the one in the player
    function play(index: number) {
        const track = tracks.value[index];
        if (!track) {
            throw new Error(`No listening pair at index ${index}`);
        }
        if (index === loadedIndex.value) {
            void player.toggle();
            return;
        }
        void player.load(track, source.value, tracks.value);
    }

    function setSource(key: PairSource) {
        pickedSource.value = key;
        if (loaded.value) {
            void player.setSource(key);
        }
    }

    function seek(fraction: number) {
        if (loaded.value) {
            player.seek(fraction);
        }
    }

    return {
        tracks,
        loaded,
        featuredIndex,
        source,
        playing,
        progress,
        currentSeconds,
        play,
        setSource,
        seek,
    };
}
