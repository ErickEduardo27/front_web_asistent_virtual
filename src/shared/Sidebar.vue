<!-- src/shared/Sidebar.vue -->
<template>
  <!-- Mobile overlay -->
  <div
    v-if="!isHidden && windowWidth < 1024"
    class="sidebar-overlay"
    @click="closeSidebar"
  ></div>

  <aside
    class="sidebar"
    :class="{
      'sidebar--collapsed': isCollapsed && !shouldShowExpanded,
      'sidebar--expanded': shouldShowExpanded,
      'sidebar--hidden': isHidden
    }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <!-- Brand -->
    <div class="brand-section">
      <div class="brand-logo">
        <div class="brand-circle">
          <div class="brand-inner-circle"></div>
        </div>
        <span class="brand-text">Rizz</span>
      </div>
    </div>

    <!-- MAIN MENU Section -->
    <div class="section-header">MENÚ PRINCIPAL</div>

    <!-- Dynamic Components from User Profiles -->
    <div
      v-for="component in userComponents"
      :key="component.id"
      class="nav-item"
      :class="{ active: isComponentActive(component) }"
      :data-tooltip="component.nombre"
    >
      <!-- Component with children -->
      <div
        v-if="hasChildren(component)"
        class="nav-item-content"
        @click="toggleComponent(component.id)"
      >
        <i :class="getComponentIcon(component.nombre)"></i>
        <span>{{ component.nombre }}</span>
        <i :class="expandedComponents[component.id] ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>

      <!-- Component without children (direct link) -->
      <RouterLink
        v-else
        :to="getComponentRoute(component)"
        class="nav-item-content"
        :class="{ active: $route.path === getComponentRoute(component) }"
      >
        <i :class="getComponentIcon(component.nombre)"></i>
        <span>{{ component.nombre }}</span>
      </RouterLink>

      <!-- Children components -->
      <div v-if="hasChildren(component) && expandedComponents[component.id]" class="nav-subitems">
        <RouterLink
          v-for="child in component.children"
          :key="child.id"
          :to="getComponentRoute(child)"
          class="nav-subitem"
          :class="{ active: $route.path === getComponentRoute(child) }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === getComponentRoute(child) }"></div>
          <span>{{ child.nombre }}</span>
        </RouterLink>
      </div>
    </div>


    <!-- CRAFTED Section -->
    <!-- <div class="section-header">CRAFTED</div> -->


  </aside>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useSidebar } from '@/composables/useSidebar'
import { useAuthStore } from '@/stores/auth'
import type { Componente } from '@/stores/auth'

// Auth store
const authStore = useAuthStore()

// Sidebar state management
const {
  isExpanded,
  isCollapsed,
  isHidden,
  shouldShowExpanded,
  sidebarWidth,
  windowWidth,
  setHovering,
  setSidebarState,
  initializeSidebar,
  handleResize
} = useSidebar()

// Close sidebar function for mobile overlay
const closeSidebar = () => {
  if (windowWidth.value < 1024) {
    setSidebarState('hidden')
  }
}

// Get user components from auth store
const userComponents = computed(() => {
  const components: Componente[] = []

  // Extract all components from user profiles
  authStore.perfiles.forEach(perfil => {
    perfil.componentes.forEach(componente => {
      // Check if component already exists
      const existingComponent = components.find(c => c.id === componente.id)
      if (!existingComponent) {
        components.push({
          ...componente,
          children: [] // Initialize children array
        })
      }
    })
  })

  return components
})

// Reactive state for expandable components
const expandedComponents = ref<Record<number, boolean>>({})

// Check if component has children (for future expansion)
const hasChildren = (component: Componente) => {
  return component.children && component.children.length > 0
}

// Toggle component expansion
const toggleComponent = (componentId: number) => {
  if (shouldShowExpanded.value) {
    expandedComponents.value[componentId] = !expandedComponents.value[componentId]
  }
}

// Check if component is active
const isComponentActive = (component: Componente) => {
  const currentRoute = window.location.pathname
  return currentRoute === getComponentRoute(component)
}

// Get component route
const getComponentRoute = (component: Componente) => {
  // Convert component name to route
  const routeMap: Record<string, string> = {
    'Dashboard': '/dashboard',
    'Bandejas de tickets': '/tickets',
    'Chat': '/chat',
    'Colas/Grupos': '/queues',
    'Usuarios': '/users',
    'Equipos & Horarios': '/teams',
    'Perfiles': '/profiles',
    'Nuevo Ticket': '/ticket-cliente',
    'Bandejas de tickets Agente': '/tickets-agente'
  }

  return routeMap[component.nombre] || `/component/${component.id}`
}

// Get component icon
const getComponentIcon = (componentName: string) => {
  const iconMap: Record<string, string> = {
    'Dashboard': 'bi bi-house-door',
    'Bandejas de tickets': 'bi bi-inbox',
    'Chat': 'bi bi-chat-dots',
    'Colas/Grupos': 'bi bi-people',
    'Usuarios': 'bi bi-person-gear',
    'Equipos & Horarios': 'bi bi-clock-history',
    'Perfiles': 'bi bi-person-badge'
  }

  return iconMap[componentName] || 'bi bi-circle'
}

// Reactive state for expandable sections (legacy)
const expandedSections = ref({
  dashboards: true, // Dashboards starts expanded
  applications: false,
  uiElements: false,
  advancedUI: false,
  forms: false,
  charts: false,
  tables: false,
  icons: false,
  maps: false,
  emailTemplates: false,
  pages: false,
  authentication: false
})

// Toggle function for expandable sections
const toggleSection = (section: string) => {
  // Only allow toggling when sidebar is expanded or hovering
  if (shouldShowExpanded.value) {
    expandedSections.value[section as keyof typeof expandedSections.value] =
      !expandedSections.value[section as keyof typeof expandedSections.value]
  }
}

// Mouse events for hover functionality
const handleMouseEnter = () => {
  if (isCollapsed.value) {
    setHovering(true)
  }
}

const handleMouseLeave = () => {
  if (isCollapsed.value) {
    setHovering(false)
  }
}

// Lifecycle hooks
onMounted(() => {
  initializeSidebar()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// Navigation items with routes
const navigationItems = {
  dashboards: [
    { label: 'Analytics', to: '/dashboard/analytics' },
    { label: 'Ecommerce', to: '/dashboard/ecommerce' }
  ],
  applications: [
    { label: 'CRM', to: '/apps/crm' },
    { label: 'Project Management', to: '/apps/projects' }
  ],
  uiElements: [
    { label: 'Buttons', to: '/components/buttons' },
    { label: 'Cards', to: '/components/cards' },
    { label: 'Modals', to: '/components/modals' }
  ],
  advancedUI: [
    { label: 'Advanced Cards', to: '/components/advanced-cards' },
    { label: 'Interactive Elements', to: '/components/interactive' }
  ],
  forms: [
    { label: 'Form Elements', to: '/components/form-elements' },
    { label: 'Form Validation', to: '/components/form-validation' }
  ],
  charts: [
    { label: 'Line Charts', to: '/components/line-charts' },
    { label: 'Bar Charts', to: '/components/bar-charts' },
    { label: 'Pie Charts', to: '/components/pie-charts' }
  ],
  tables: [
    { label: 'Data Tables', to: '/components/data-tables' },
    { label: 'Sortable Tables', to: '/components/sortable-tables' }
  ],
  icons: [
    { label: 'Icon Library', to: '/components/icons' },
    { label: 'Custom Icons', to: '/components/custom-icons' }
  ],
  maps: [
    { label: 'Google Maps', to: '/components/google-maps' },
    { label: 'Interactive Maps', to: '/components/interactive-maps' }
  ],
  emailTemplates: [
    { label: 'Newsletter', to: '/templates/newsletter' },
    { label: 'Transactional', to: '/templates/transactional' }
  ],
  pages: [
    { label: 'Profile', to: '/pages/profile' },
    { label: 'Settings', to: '/pages/settings' },
    { label: 'Pricing', to: '/pages/pricing' }
  ],
  authentication: [
    { label: 'Login', to: '/auth/login' },
    { label: 'Register', to: '/auth/register' },
    { label: 'Forgot Password', to: '/auth/forgot-password' }
  ]
}
</script>

<style scoped>
/* Base sidebar layout */
.sidebar {
  width: 260px;
  background: #ffffff;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  z-index: 999;
  overflow-y: auto;
  overflow-x: hidden;
  border-right: 1px solid #e5e7eb;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Sidebar states */
.sidebar--collapsed {
  width: 70px;
}

.sidebar--expanded {
  width: 260px;
}

.sidebar--hidden {
  transform: translateX(-100%);
}

/* Collapsed state styles - hide text elements but keep icons */
.sidebar--collapsed .brand-text,
.sidebar--collapsed .section-header,
.sidebar--collapsed .nav-item-content span:not(.bi):not([class*="bi-"]),
.sidebar--collapsed .nav-subitems,
.sidebar--collapsed .new-badge,
.sidebar--collapsed .nav-item-content .bi-chevron-right,
.sidebar--collapsed .nav-item-content .bi-chevron-down {
 /*  display: none;
  opacity: 0;
  visibility: hidden; */
  opacity: 0;
  visibility: hidden;
  position: absolute;
  transition: opacity 0.2s ease, visibility 0.2s ease;
}

/* Keep icons visible in collapsed state */
.sidebar--collapsed .nav-item-content i.bi {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.25s ease, visibility 0.25s ease;
}

.sidebar--expanded .brand-text,
.sidebar--expanded .section-header,
.sidebar--expanded .nav-item-content span,
.sidebar--expanded .nav-subitems,
.sidebar--expanded .new-badge {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.3s ease 0.1s, visibility 0.3s ease 0.1s;
}

/* Collapsed brand section */
.sidebar--collapsed .brand-section {
  padding: 24px 12px;
  justify-content: center;
}

.sidebar--collapsed .brand-logo {
  justify-content: center;
}

/* Collapsed navigation items */
.sidebar--collapsed .nav-item-content {
  justify-content: center;
  padding: 12px;
  position: relative;
}

.sidebar--collapsed .nav-item-content i.bi {
  margin: 0;
  font-size: 18px;
  color: inherit;
  opacity: 1 !important;
  visibility: visible !important;
}

/* Ensure brand circle is visible when collapsed */
.sidebar--collapsed .brand-circle {
  opacity: 1;
  visibility: visible;
}

/* Collapsed section headers - hide completely */
.sidebar--collapsed .section-header {
  height: 0;
  padding: 0;
  margin: 8px 0 0 0;
  overflow: hidden;
}

/* Tooltip for collapsed items */
.sidebar--collapsed .nav-item {
  position: relative;
}

.sidebar--collapsed .nav-item:hover::after {
  content: attr(data-tooltip);
  position: absolute;
  left: 70px;
  top: 50%;
  transform: translateY(-50%);
  background: #1f2937;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 1000;
  opacity: 1;
  pointer-events: none;
}

.sidebar--collapsed .nav-item:hover::before {
  content: '';
  position: absolute;
  left: 65px;
  top: 50%;
  transform: translateY(-50%);
  border: 5px solid transparent;
  border-right-color: #1f2937;
  z-index: 1000;
}

/* Brand section */
.brand-section {
  padding: 24px 20px;
  display: flex;
  justify-content: center;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-circle {
  width: 36px;
  height: 36px;
  background: #22c55e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.brand-inner-circle {
  width: 12px;
  height: 12px;
  background: #ff9800;
  border-radius: 50%;
  position: absolute;
  top: 6px;
  right: 6px;
}

.brand-text {
  font-weight: 700;
  font-size: 18px;
  color: #000000;
}

/* Section headers */
.section-header {
  font-size: 11px;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 16px 20px 8px 20px;
  margin-top: 8px;
}

/* Navigation items */
.nav-item {
  margin: 0 8px 4px 8px;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.nav-item:hover {
  background: #f3f4f6;
}

.nav-item.active {
  background: #f5fcf5;
  position: relative;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: #22c55e;
  border-radius: 0 2px 2px 0;
}

.nav-item-content {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  position: relative;
  cursor: pointer;
  transition: all 0.15s ease;
}

.nav-item.active .nav-item-content {
  color: #22c55e;
}

.nav-item-content i {
  font-size: 16px;
  width: 16px;
  text-align: center;
}

.nav-item-content span {
  flex: 1;
}

.nav-item-content .bi-chevron-right,
.nav-item-content .bi-chevron-down {
  font-size: 12px;
  color: #9ca3af;
}

.nav-item.active .nav-item-content .bi-chevron-down {
  color: #22c55e;
}

/* New badge */
.new-badge {
  background: #a3f8a37c;
  color: #22c55e;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  margin-right: 8px;
}

/* Sub-items */
.nav-subitems {
  margin-left: 24px;
  margin-top: 4px;
  margin-bottom: 8px;
  transition: all 0.3s ease;
  overflow: hidden;
}

.nav-subitem {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: #6b7280;
  font-size: 13px;
  transition: color 0.15s ease;
  text-decoration: none !important;
  border-radius: 6px;
  margin: 2px 0;
}

.nav-subitem:hover {
  color: #22c55e;
  background: rgba(76, 175, 80, 0.05);
}

.nav-subitem.active {
  color: #22c55e;
}

.subitem-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d1d5db;
}

.subitem-dot.active {
  background: #22c55e;
}

/* Hover effects */
.nav-item:not(.active):hover .nav-item-content {
  color: #1f2937;
}

.nav-subitem:hover {
  color: #22c55e;
}

.nav-subitem:hover .subitem-dot {
  background: #22c55e;
}

/* Sidebar scrollbar styling */
.sidebar::-webkit-scrollbar {
  width: 6px;
}

.sidebar::-webkit-scrollbar-track {
  background: #f1f5f9;
}

.sidebar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Mobile overlay */
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
  backdrop-filter: blur(2px);
}
a{
  text-decoration: none !important;
}
/* Responsive sidebar behavior */
@media (max-width: 1024px) {
  .sidebar {
    z-index: 999;
  }

  .sidebar--hidden {
    transform: translateX(-100%);
  }

  .sidebar--expanded {
    transform: translateX(0);
  }
}

/* Ensure sidebar content is properly spaced */
.sidebar-content {
  padding-bottom: 2rem;
}
</style>
