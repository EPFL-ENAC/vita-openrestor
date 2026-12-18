import { computed, ref, watch } from 'vue';
import { fetchModelCard } from 'src/api/models';
import { useAuthStore } from 'src/stores/auth';
import type { ModelCard } from 'src/types/models';

export type ModelCardStatus = 'loading' | 'ready' | 'not-found' | 'error';

// Loads the model card of the version in the address, and loads it again when the visitor
// picks another degradation class or signs in or out (a private card shows to its owner only).
export function useModelCard(versionId: () => string) {
    const auth = useAuthStore();

    const card = ref<ModelCard | null>(null);
    const status = ref<ModelCardStatus>('loading');
    // true while another class loads: the card on screen stays until the answer arrives
    const refreshing = ref(false);
    let requestId = 0;

    // The class of the results on screen. null before the first answer.
    const scopeId = computed(() => card.value?.result?.scopeId ?? null);

    // `scope` null asks for the first class of the track. `keep` leaves the card on screen
    // while the request runs.
    async function load(scope: string | null, keep: boolean) {
        const id = ++requestId;
        refreshing.value = keep;
        if (!keep) {
            card.value = null;
            status.value = 'loading';
        }
        try {
            const data = await fetchModelCard(versionId(), scope, auth.user);
            // Ignore an answer that arrives after a newer request
            if (id !== requestId) {
                return;
            }
            card.value = data;
            status.value = data === null ? 'not-found' : 'ready';
        } catch (e: unknown) {
            if (id === requestId) {
                card.value = null;
                status.value = 'error';
            }
            // The page shows the error state; the error itself still reaches the error tracker
            throw e;
        } finally {
            if (id === requestId) {
                refreshing.value = false;
            }
        }
    }

    function selectScope(scope: string) {
        void load(scope, true);
    }

    function retry() {
        void load(null, false);
    }

    watch(versionId, () => void load(null, false), { immediate: true });
    watch(
        () => auth.user?.email,
        () => void load(scopeId.value, true),
    );

    return { card, status, refreshing, scopeId, selectScope, retry };
}
