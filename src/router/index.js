import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/useAuthStore'

const routes = [
  { path: '/', component: () => import('../pages/Home.vue') },
  { path: '/jobs', component: () => import('../pages/Jobs.vue') },
  { path: '/jobs/:id', component: () => import('../pages/JobDetail.vue') },
  { path: '/countries', component: () => import('../pages/Countries.vue') },
  { path: '/countries/:code', component: () => import('../pages/CountryDetail.vue') },
  { path: '/interview', component: () => import('../pages/InterviewPrep.vue') },
  { path: '/interview/:slug', component: () => import('../pages/InterviewCategory.vue') },
  { path: '/login', component: () => import('../pages/Login.vue') },
  { path: '/register', component: () => import('../pages/Register.vue') },
  {
    path: '/dashboard',
    component: () => import('../pages/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation guard
router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login'
  }
})

export default router