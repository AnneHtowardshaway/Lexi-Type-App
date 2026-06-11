import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/typing',
  },
  {
    path: '/typing',
    name: 'typing',
    component: () => import('../pages/TypingPractice.vue'),
  },
  {
    path: '/dictionary',
    name: 'dictionary',
    component: () => import('../pages/DictionaryPage.vue'),
  },
  {
    path: '/statistics',
    name: 'statistics',
    component: () => import('../pages/StatisticsPage.vue'),
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../pages/SettingsPage.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
