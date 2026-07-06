import { createRouter, createWebHistory } from 'vue-router'
import { authGuard } from '@auth0/auth0-vue'
import Home from './views/Home.vue'
import Profile from './views/Profile.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      // Protected route: unauthenticated visits trigger a login redirect.
      // This is what we assert against in the tests.
      beforeEnter: authGuard,
    },
  ],
})
