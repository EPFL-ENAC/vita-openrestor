import { ref } from 'vue';
import { defineStore } from 'pinia';
import {
    createApiKey,
    fetchAccount,
    revokeApiKey,
    revokeSharedLink,
    unpublishModel,
} from 'src/api/account';
import type { AccountData, PublishedModel } from 'src/types/account';

// What the account page shows and changes: listening profile, shared links, API keys and
// published models of the signed-in researcher. Every change goes through the API module,
// so the Studio and the next visit of the page see it. The page loads again on each visit.
export const useAccountStore = defineStore('account', () => {
    // null until loaded
    const data = ref<AccountData | null>(null);
    const loading = ref(false);
    // Set when the last load failed
    const error = ref<Error | null>(null);

    async function load() {
        loading.value = true;
        error.value = null;
        try {
            data.value = await fetchAccount();
        } catch (e: unknown) {
            error.value = e instanceof Error ? e : new Error(String(e));
        } finally {
            loading.value = false;
        }
    }

    function loaded(): AccountData {
        if (!data.value) {
            throw new Error('Account data is not loaded');
        }
        return data.value;
    }

    async function revokeLink(id: string) {
        const account = loaded();
        await revokeSharedLink(id);
        account.sharedLinks = account.sharedLinks.filter((link) => link.id !== id);
    }

    async function generateKey() {
        const account = loaded();
        const key = await createApiKey();
        account.apiKeys = [key, ...account.apiKeys];
        return key;
    }

    async function revokeKey(id: string) {
        const account = loaded();
        await revokeApiKey(id);
        account.apiKeys = account.apiKeys.filter((key) => key.id !== id);
    }

    // Takes one model version off the leaderboard
    async function unpublish(model: PublishedModel) {
        const account = loaded();
        await unpublishModel(model.versionId);
        account.publishedModels = account.publishedModels.filter(
            (m) => m.versionId !== model.versionId,
        );
    }

    return { data, loading, error, load, revokeLink, generateKey, revokeKey, unpublish };
});
