import { createRouter, createWebHistory, type RouteLocationNormalized, type NavigationGuardNext } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard', // 👈 Redirección automática
    },
    {
      path: '/auth/login',
      name: 'login',
      component: () => import('../pages/auth/Login.vue'),
      meta: {
        layout: 'auth',
        requiresAuth: false,
        hideForAuth: true,
        title: 'Login'
      }
    },
    {
      path: '/chat-assistant',
      name: 'chat-assistant',
      component: () => import('../views/ChatAssistantView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Chat Asistente'
      }
    },	
    {
      path: '/auth/login-client',
      name: 'login-client',
      component: () => import('../pages/auth/LoginClient.vue'),
      meta: {
        layout: 'auth',
        requiresAuth: false,
        hideForAuth: false,
        title: 'Login Cliente'
      }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../pages/Dashboard.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Dashboard'
      }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfileView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Perfil'
      }
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        requiresStaff: true,
        title: 'Administración'
      }
    },
    {
      path: '/ticket-cliente',
      name: 'ticketCliente',
      component: () => import('../views/cliente/TicketCreatedView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Tickets Cliente'
      }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: false,
        title: 'Acerca de'
      }
    },
    // Dynamic component routes
    {
      path: '/tickets',
      name: 'tickets',
      component: () => import('../views/TicketsView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Bandejas de tickets'
      }
    },
    {
      path: '/tickets-agente',
      name: 'tickets-agente',
      component: () => import('../views/TicketsAgenteView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Bandejas de tickets Agente'
      }
    },
    {
      path: '/chat',
      name: 'chat',
      component: () => import('../views/ChatView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Chat'
      }
    },
    {
      path: '/queues',
      name: 'queues',
      component: () => import('../views/QueuesView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Colas/Grupos'
      }
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('../views/UsersView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Usuarios'
      }
    },
    {
      path: '/teams',
      name: 'teams',
      component: () => import('../views/TeamsView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Equipos & Horarios'
      }
    },
    {
      path: '/profiles',
      name: 'profiles',
      component: () => import('../views/ProfilesView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Perfiles'
      }
    },
    {
      path: '/component/:id',
      name: 'component',
      component: () => import('../views/ComponentView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Componente'
      }
    },
    // CRUD Routes for Ticket Management System
    {
      path: '/ticket/:id',
      name: 'ticket-detail',
      component: () => import('../views/ticketdetailView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Detalle del Ticket'
      }
    },
    {
      path: '/ticket/:id',
      name: 'ticket-detail-agente',
      component: () => import('../views/ticketdetailAgenteView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Detalle del Ticket'
      }
    },
    /* {
      path: '/ticket/create',
      name: 'ticket-create',
      component: () => import('../views/tickets/TicketCreateView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        title: 'Crear Ticket'
      }
    }, */
    /* {
      path: '/priorities',
      name: 'priorities',
      component: () => import('../views/admin/PrioritiesView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        requiresStaff: true,
        title: 'Prioridades'
      }
    }, */
    /* {
      path: '/ticket-statuses',
      name: 'ticket-statuses',
      component: () => import('../views/admin/TicketStatusesView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: true,
        requiresStaff: true,
        title: 'Estados de Tickets'
      }
    }, */
    /*  {
       path: '/channels',
       name: 'channels',
       component: () => import('../views/admin/ChannelsView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Canales'
       }
     },
     {
       path: '/agents',
       name: 'agents',
       component: () => import('../views/admin/AgentsView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Agentes'
       }
     },
     {
       path: '/categories',
       name: 'categories',
       component: () => import('../views/admin/CategoriesView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Categorías'
       }
     },
     {
       path: '/sla-policies',
       name: 'sla-policies',
       component: () => import('../views/admin/SLAPoliciesView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Políticas SLA'
       }
     },
     {
       path: '/chat-platforms',
       name: 'chat-platforms',
       component: () => import('../views/admin/ChatPlatformsView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Plataformas de Chat'
       }
     },
     {
       path: '/chat-sessions',
       name: 'chat-sessions',
       component: () => import('../views/admin/ChatSessionsView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Sesiones de Chat'
       }
     },
     {
       path: '/satisfaction-surveys',
       name: 'satisfaction-surveys',
       component: () => import('../views/admin/SatisfactionSurveysView.vue'),
       meta: {
         layout: 'dashboard',
         requiresAuth: true,
         requiresStaff: true,
         title: 'Encuestas de Satisfacción'
       }
     }, */
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        layout: 'dashboard',
        requiresAuth: false,
        title: 'Página no encontrada'
      }
    }
  ],
})

const redirectMap: Record<string, string> = {
  'Admin': 'dashboard',
  'Agente': 'dashboard',
  'Solicitante': 'tickets-cliente'
}

// Global navigation guards
router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
  const authStore = useAuthStore()

  // Verificar autenticación al iniciar
  if (!authStore.isAuthenticated) {
    authStore.checkAuth()
  }

  const { isAuthenticated, user, perfiles } = authStore
  const perfil = perfiles[0]
  const perfilName = perfil?.descripcion
  const redirectPath = redirectMap[perfilName]

  // Si la ruta requiere autenticación y el usuario no está autenticado
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Guardar la ruta de destino para redirigir después del login
    next({
      name: 'login',
      query: { redirect: to.fullPath }
    })
    return
  }

  // Si la ruta requiere ser staff y el usuario no es staff
  if (to.meta.requiresStaff && !user?.is_staff) {
    next({ name: redirectPath })
    return
  }

  // Si el usuario está autenticado y trata de acceder a login, redirigir al dashboard
  if (!to.meta.requiresAuth && isAuthenticated) {
    next({ name: redirectPath })
    return
  }

  // Establecer el título de la página
  if (to.meta.title) {
    document.title = `${to.meta.title} - Vue Professional App`
  }

  next()
})

export default router
