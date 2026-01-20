import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/top',
    },
    {
      path: '/:type(top|new|best|ask|show|job)',
      name: 'stories',
      component: () => import('../views/StoriesView.vue'),
      props: true,
    },
    {
      path: '/item/:id',
      name: 'item',
      component: () => import('../views/ItemView.vue'),
      props: true,
    },
    {
      path: '/user/:username',
      name: 'user',
      component: () => import('../views/UserView.vue'),
      props: true,
    },
  ],
});

export default router;
