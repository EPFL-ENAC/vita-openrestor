import { defineRouter } from '#q-app';
import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';
import routes from './routes';
import { useAuthStore } from 'src/stores/auth';

// Where a sign-in lands when the visitor did not ask for a protected page first
export const AFTER_SIGNIN_ROUTE = 'studio-models';

export default defineRouter(function ({ store }) {
    const createHistory = import.meta.env.QUASAR_SERVER ? createMemoryHistory : createWebHistory;

    const router = createRouter({
        // A link to a section (#api-and-cli) scrolls to it, below the fixed top navigation
        scrollBehavior: (to, from, saved) => {
            if (saved) {
                return saved;
            }
            if (to.hash) {
                return { el: to.hash, top: 88, behavior: 'smooth' };
            }
            if (to.path === from.path) {
                return false;
            }
            return { left: 0, top: 0 };
        },
        routes,
        history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
    });

    // Fails closed: a route needs a sign-in unless its meta marks it public.
    // This only steers the UI, the backend must still reject unauthenticated calls.
    router.beforeEach((to) => {
        const authStore = useAuthStore(store);

        if (to.name === 'signin' && authStore.isAuthenticated) {
            return { name: AFTER_SIGNIN_ROUTE };
        }
        if (to.meta.public || authStore.isAuthenticated) {
            return true;
        }
        return { name: 'signin', query: { redirect: to.fullPath } };
    });

    return router;
});
