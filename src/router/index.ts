/* import { createRouter, createWebHistory, type RouteLocationNormalized, type NavigationGuardNext } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: false }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/rizz-login',
      name: 'rizz-login',
      component: () => import('../views/RizzLoginView.vue'),
      meta: { requiresAuth: false, hideForAuth: true }
    },
    {
      path: '/rizz-dashboard',
      name: 'rizz-dashboard',
      component: () => import('../views/RizzDashboardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { requiresAuth: false, hideForAuth: true }
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: { requiresAuth: true, requiresRole: 'admin' }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: () => import('../views/NotFoundView.vue'),
      meta: { requiresAuth: false }
    }
  ],
})

// Global navigation guards
router.beforeEach((to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
  const authStore = useAuthStore()
  const { isAuthenticated, user } = authStore

  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }

  // Check if route requires specific role
  if (to.meta.requiresRole && user?.role !== to.meta.requiresRole) {
    next({ name: 'home' })
    return
  }

  // Hide routes for authenticated users (like login page)
  if (to.meta.hideForAuth && isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }

  next()
})

export default router
 */

import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../pages/Dashboard.vue';
import Login from '../pages/auth/Login.vue';

const routes = [
  { path: '/', name: 'home', component: Dashboard, meta: { layout: 'dashboard', requiresAuth: true } },
  { path: '/auth/login', name: 'login', component: Login, meta: { layout: 'auth' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard muy simple de demo
router.beforeEach((to, _from, next) => {
  const authed = !!localStorage.getItem('demo_token')
  if (to.meta.requiresAuth && !authed) return next({ name: 'login' })
  next()
})

export default router