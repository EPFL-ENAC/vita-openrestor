import { defineRouter } from '#q-app/wrappers';
import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';
import routes from './routes';
import { useAuthStore } from 'src/stores/auth';

export default defineRouter(function ({ store }) {
    const createHistory = process.env.SERVER ? createMemoryHistory : createWebHistory;

    const router = createRouter({
        scrollBehavior: () => ({ left: 0, top: 0 }),
        routes,
        history: createHistory(process.env.VUE_ROUTER_BASE),
    });

    // Fails closed: a route needs a sign-in unless its meta marks it public.
    // This only steers the UI, the backend must still reject unauthenticated calls.
    router.beforeEach(async (to) => {
        const authStore = useAuthStore(store);
        await authStore.init();

        if (to.name === 'signin' && authStore.isAuthenticated) {
            return '/';
        }
        if (to.meta.public || authStore.isAuthenticated) {
            return true;
        }
        return { name: 'signin', query: { redirect: to.fullPath } };
    });

    return router;
});
