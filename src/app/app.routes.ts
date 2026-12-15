import type { RouteRecordRaw } from 'vue-router';

/**
 * Every page is lazy. vite-ssg pre-renders each path without a parameter, plus `/404` (vite.config.ts), and links
 * the chunks of the page it rendered.
 */
export const routes: RouteRecordRaw[] = [
	{ path: '/', component: () => import('./pages/home/home.page.vue') },
	{ path: '/core', component: () => import('./pages/core/core.page.vue') },
	{ path: '/translate', component: () => import('./pages/translate/translate.page.vue') },
	{ path: '/prime', component: () => import('./pages/prime/prime.page.vue') },
	{ path: '/:pathMatch(.*)*', component: () => import('./pages/not-found/not-found.page.vue') },
];
