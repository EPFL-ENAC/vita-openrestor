import type { RouteRecordRaw } from 'vue-router';

declare module 'vue-router' {
    interface RouteMeta {
        // Reachable without a sign-in. Every other route needs one.
        public?: boolean;
        // No site footer (the Arena and the sign-in page fill the window; the leaderboard
        // and the model card end with the player bar)
        hideFooter?: boolean;
        // No player bar (the Arena has its own transport)
        hidePlayer?: boolean;
        // Which top navigation link shows as active
        section?: 'arena' | 'leaderboard' | 'datasets' | 'docs' | 'studio';
    }
}

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: () => import('layouts/MainLayout.vue'),
        children: [
            {
                path: '',
                name: 'home',
                component: () => import('pages/HomePage.vue'),
                meta: { public: true },
            },
            {
                path: 'arena',
                name: 'arena',
                component: () => import('pages/ArenaPage.vue'),
                meta: { public: true, hideFooter: true, hidePlayer: true, section: 'arena' },
            },
            {
                path: 'leaderboard',
                name: 'leaderboard',
                component: () => import('pages/LeaderboardPage.vue'),
                meta: { public: true, hideFooter: true, section: 'leaderboard' },
            },
            {
                path: 'models/:versionId',
                name: 'model',
                component: () => import('pages/ModelPage.vue'),
                meta: { public: true, hideFooter: true, section: 'leaderboard' },
            },
            {
                // A shared link: /model?shared=<token>
                path: 'model',
                name: 'model-shared',
                component: () => import('pages/SharedModelPage.vue'),
                meta: { public: true, hideFooter: true, section: 'leaderboard' },
            },
            {
                path: 'datasets',
                name: 'datasets',
                component: () => import('pages/DatasetsPage.vue'),
                meta: { public: true, section: 'datasets' },
            },
            {
                path: 'docs',
                component: () => import('layouts/DocsLayout.vue'),
                meta: { public: true, section: 'docs' },
                children: [
                    { path: '', redirect: { name: 'docs-protocol' } },
                    {
                        path: 'evaluation-protocol',
                        name: 'docs-protocol',
                        component: () => import('pages/docs/DocsProtocolPage.vue'),
                    },
                    {
                        path: 'about',
                        name: 'docs-about',
                        component: () => import('pages/docs/DocsAboutPage.vue'),
                    },
                    {
                        path: 'privacy',
                        name: 'docs-privacy',
                        component: () => import('pages/docs/DocsPrivacyPage.vue'),
                    },
                ],
            },
            {
                path: 'signin',
                name: 'signin',
                component: () => import('pages/SigninPage.vue'),
                meta: { public: true, hideFooter: true, hidePlayer: true },
            },
            {
                path: 'studio',
                component: () => import('layouts/StudioLayout.vue'),
                meta: { section: 'studio' },
                children: [
                    { path: '', redirect: { name: 'studio-models' } },
                    {
                        path: 'models',
                        name: 'studio-models',
                        component: () => import('pages/studio/StudioModelsPage.vue'),
                    },
                    {
                        path: 'leaderboard',
                        name: 'studio-leaderboard',
                        component: () => import('pages/studio/StudioLeaderboardPage.vue'),
                    },
                    {
                        path: 'studies',
                        name: 'studio-studies',
                        component: () => import('pages/studio/StudioStudiesPage.vue'),
                    },
                    {
                        path: 'api-keys',
                        name: 'studio-api-keys',
                        component: () => import('pages/studio/StudioApiKeysPage.vue'),
                    },
                ],
            },
            {
                path: 'account',
                name: 'account',
                component: () => import('pages/AccountPage.vue'),
            },
            // Always leave this as last one
            {
                path: ':catchAll(.*)*',
                name: 'not-found',
                component: () => import('pages/ErrorNotFound.vue'),
                meta: { public: true },
            },
        ],
    },
];

export default routes;
