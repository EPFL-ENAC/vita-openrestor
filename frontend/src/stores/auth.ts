import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { closeSession, openSession } from 'src/api/session';
import type { SessionUser } from 'src/types/session';

// The signed-in account. The session is kept in the browser's local storage, so a page
// reload keeps the user signed in. It only steers the interface: a real backend must still
// reject calls that carry no valid session.
export const useAuthStore = defineStore(
    'auth',
    () => {
        const user = ref<SessionUser | null>(null);

        const isAuthenticated = computed(() => user.value !== null);

        async function signIn() {
            user.value = await openSession();
        }

        async function signOut() {
            await closeSession();
            user.value = null;
        }

        return { user, isAuthenticated, signIn, signOut };
    },
    { persist: { pick: ['user'] } },
);
