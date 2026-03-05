/**
 * Vue Router Configuration
 * 
 * Defines all application routes with:
 * - TypeScript type safety
 * - Lazy loading for all components
 * - Typed route meta fields
 * - Navigation guards
 */

import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

// =============================================================================
// TYPES
// =============================================================================

declare module 'vue-router' {
  interface RouteMeta {
    /** Greek page title */
    title?: string
    /** Requires authentication */
    requiresAuth?: boolean
    /** Required permission */
    requiredPermission?: string
    /** Required role */
    requiredRole?: string
    /** Hide sidebar */
    hideSidebar?: boolean
    /** Page layout */
    layout?: 'default' | 'minimal' | 'fullscreen'
  }
}

// =============================================================================
// ROUTES
// =============================================================================

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Αρχική' },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { title: 'Προφίλ' },
  },

  // Beneficiaries Routes
  {
    path: '/beneficiaries',
    name: 'beneficiaries',
    component: () => import('@/views/BeneficiariesView.vue'),
    meta: { title: 'Δικαιούχοι' },
  },
  {
    path: '/beneficiaries/upload',
    name: 'beneficiaries-upload',
    component: () => import('@/views/UploadBeneficiariesView.vue'),
    meta: { title: 'Προσθήκη Δικαιούχων' },
  },
  {
    path: '/beneficiaries/manage',
    name: 'beneficiaries-manage',
    component: () => import('@/views/BeneficiariesManageView.vue'),
    meta: { title: 'Προβολή & διαχείριση δικαιούχων' },
  },
  {
    path: '/beneficiaries/:id',
    name: 'beneficiary-details',
    component: () => import('@/views/BeneficiaryDetailsView.vue'),
    props: true,
    meta: { title: 'Στοιχεία Δικαιούχου' },
  },

  // Cards Routes
  {
    path: '/cards',
    name: 'cards',
    component: () => import('@/views/CardsVIew.vue'),
    meta: { title: 'Διαχείριση Καρτών' },
  },
  {
    path: '/cards/upload',
    name: 'cards-upload',
    component: () => import('@/views/NewCardOrderPage.vue'),
    meta: { title: 'Παραγγελία νέας κάρτας' },
  },
  {
    path: '/cards/topups',
    name: 'cards-topups',
    component: () => import('@/views/TopupsCardView.vue'),
    meta: { title: 'Ιστορικό Φορτίσεων' },
  },
  {
    path: '/cards/status',
    name: 'cards-status',
    component: () => import('@/views/CardStatusView.vue'),
    meta: { title: 'Καταστάσεις Καρτών' },
  },

  // History Routes
  {
    path: '/history',
    name: 'history',
    component: () => import('@/views/HistoryView.vue'),
    meta: { title: 'Ιστορικό' },
  },
  {
    path: '/history/topups',
    name: 'history-topups',
    component: () => import('@/views/TopupsHistoryView.vue'),
    meta: { title: 'Ιστορικό Φορτίσεων' },
  },

  // Info Routes
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/views/FAQView.vue'),
    meta: { title: 'Συχνές Ερωτήσεις' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: 'Επικοινωνία' },
  },

  // 404 Catch-all
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

// =============================================================================
// ROUTER INSTANCE
// =============================================================================

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// =============================================================================
// NAVIGATION GUARDS
// =============================================================================

/**
 * Global before guard for authentication and authorization
 */
router.beforeEach((to, from, next) => {
  // Check authentication requirement
  if (to.meta.requiresAuth) {
    // TODO: Implement actual auth check when backend is ready
    // const authStore = useAuthStore()
    // if (!authStore.isAuthenticated) {
    //   return next({ name: 'login', query: { redirect: to.fullPath } })
    // }

    // Check permission
    // if (to.meta.requiredPermission) {
    //   if (!authStore.hasPermission(to.meta.requiredPermission)) {
    //     return next({ name: 'unauthorized' })
    //   }
    // }

    // Check role
    // if (to.meta.requiredRole) {
    //   if (!authStore.hasRole(to.meta.requiredRole)) {
    //     return next({ name: 'unauthorized' })
    //   }
    // }
  }

  next()
})

/**
 * Global after guard for page title
 */
router.afterEach((to) => {
  const baseTitle = 'Meal Cards'
  document.title = to.meta?.title ? `${to.meta.title} · ${baseTitle}` : baseTitle
})

// =============================================================================
// EXPORT
// =============================================================================

export default router
