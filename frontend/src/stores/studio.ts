import { ref } from 'vue';
import { defineStore } from 'pinia';
import * as api from 'src/api/studio';
import type { NewListeningStudy, NewModelCard, PublishLinks, Studio } from 'src/types/studio';

// The signed-in researcher's Studio: model cards, listening studies and API keys.
// Every change goes through the API module, which answers with the new state of the Studio.
// Nothing is kept in the browser: a page reload starts again from the mock data.
export const useStudioStore = defineStore('studio', () => {
    // null until the first load
    const studio = ref<Studio | null>(null);
    const loading = ref(false);
    // true when the last load failed
    const failed = ref(false);

    async function load() {
        loading.value = true;
        failed.value = false;
        try {
            studio.value = await api.fetchStudio();
        } catch (e: unknown) {
            failed.value = true;
            throw e;
        } finally {
            loading.value = false;
        }
    }

    // The three Studio pages share the data. Each visit loads it again, as the account page
    // can change it (API keys, published versions, studies). The last data stays on the page
    // during the load.
    async function ensureLoaded() {
        if (!loading.value) {
            await load();
        }
    }

    async function createModel(input: NewModelCard) {
        studio.value = await api.createModel(input);
    }

    async function publishModel(id: string, links: PublishLinks) {
        studio.value = await api.publishModel(id, links);
    }

    async function unpublishModel(id: string) {
        studio.value = await api.unpublishModel(id);
    }

    async function deleteModel(id: string) {
        studio.value = await api.deleteModel(id);
    }

    // Answers with the id of the new study
    async function createStudy(input: NewListeningStudy): Promise<string> {
        const created = await api.createStudy(input);
        studio.value = created.studio;
        return created.studyId;
    }

    async function closeStudy(id: string) {
        studio.value = await api.closeStudy(id);
    }

    async function removeStudy(id: string) {
        studio.value = await api.removeStudy(id);
    }

    async function generateApiKey() {
        studio.value = await api.generateApiKey();
    }

    async function revokeApiKey(id: string) {
        studio.value = await api.revokeApiKey(id);
    }

    return {
        studio,
        loading,
        failed,
        load,
        ensureLoaded,
        createModel,
        publishModel,
        unpublishModel,
        deleteModel,
        createStudy,
        closeStudy,
        removeStudy,
        generateApiKey,
        revokeApiKey,
    };
});
