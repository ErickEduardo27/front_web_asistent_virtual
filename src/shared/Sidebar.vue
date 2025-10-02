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
    <div class="section-header">MAIN MENU</div>
    
    <!-- Dashboards (Active) -->
    <div class="nav-item active" data-tooltip="Dashboards">
      <div class="nav-item-content" @click="toggleSection('dashboards')">
        <i class="bi bi-house-door"></i>
        <span>Dashboards</span>
        <i :class="expandedSections.dashboards ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.dashboards" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.dashboards"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Applications -->
    <div class="nav-item" data-tooltip="Applications">
      <div class="nav-item-content" @click="toggleSection('applications')">
        <i class="bi bi-grid-3x3-gap"></i>
        <span>Applications</span>
        <i :class="expandedSections.applications ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.applications" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.applications"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- COMPONENTS Section -->
    <div class="section-header">COMPONENTS</div>
    
    <!-- UI Elements -->
    <div class="nav-item" data-tooltip="UI Elements">
      <div class="nav-item-content" @click="toggleSection('uiElements')">
        <i class="bi bi-circle"></i>
        <span>UI Elements</span>
        <i :class="expandedSections.uiElements ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.uiElements" class="nav-subitems">
          <RouterLink
          v-for="item in navigationItems.uiElements"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
          </RouterLink>
        </div>
      </div>

    <!-- Advanced UI -->
    <div class="nav-item" data-tooltip="Advanced UI">
      <div class="nav-item-content" @click="toggleSection('advancedUI')">
        <i class="bi bi-hand-index"></i>
        <span>Advanced UI</span>
        <span class="new-badge">New</span>
        <i :class="expandedSections.advancedUI ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.advancedUI" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.advancedUI"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Forms -->
    <div class="nav-item" data-tooltip="Forms">
      <div class="nav-item-content" @click="toggleSection('forms')">
        <i class="bi bi-file-text"></i>
        <span>Forms</span>
        <i :class="expandedSections.forms ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.forms" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.forms"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Charts -->
    <div class="nav-item" data-tooltip="Charts">
      <div class="nav-item-content" @click="toggleSection('charts')">
        <i class="bi bi-bar-chart"></i>
        <span>Charts</span>
        <i :class="expandedSections.charts ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.charts" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.charts"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Tables -->
    <div class="nav-item" data-tooltip="Tables">
      <div class="nav-item-content" @click="toggleSection('tables')">
        <i class="bi bi-table"></i>
        <span>Tables</span>
        <i :class="expandedSections.tables ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.tables" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.tables"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Icons -->
    <div class="nav-item" data-tooltip="Icons">
      <div class="nav-item-content" @click="toggleSection('icons')">
        <i class="bi bi-trophy"></i>
        <span>Icons</span>
        <i :class="expandedSections.icons ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.icons" class="nav-subitems">
      <RouterLink
          v-for="item in navigationItems.icons"
        :key="item.to"
        :to="item.to"
          class="nav-subitem"
        :class="{ active: $route.path === item.to }"
      >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
        <span>{{ item.label }}</span>
      </RouterLink>
      </div>
    </div>

    <!-- Maps -->
    <div class="nav-item" data-tooltip="Maps">
      <div class="nav-item-content" @click="toggleSection('maps')">
        <i class="bi bi-geo-alt"></i>
        <span>Maps</span>
        <i :class="expandedSections.maps ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.maps" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.maps"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Email Templates -->
    <div class="nav-item" data-tooltip="Email Templates">
      <div class="nav-item-content" @click="toggleSection('emailTemplates')">
        <i class="bi bi-envelope-arrow-up"></i>
        <span>Email Templates</span>
        <i :class="expandedSections.emailTemplates ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.emailTemplates" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.emailTemplates"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- CRAFTED Section -->
    <div class="section-header">CRAFTED</div>
    
    <!-- Pages -->
    <div class="nav-item" data-tooltip="Pages">
      <div class="nav-item-content" @click="toggleSection('pages')">
        <i class="bi bi-file-earmark-star"></i>
        <span>Pages</span>
        <i :class="expandedSections.pages ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
        </div>
      <div v-show="expandedSections.pages" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.pages"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Authentication -->
    <div class="nav-item" data-tooltip="Authentication">
      <div class="nav-item-content" @click="toggleSection('authentication')">
        <i class="bi bi-person-lock"></i>
        <span>Authentication</span>
        <i :class="expandedSections.authentication ? 'bi bi-chevron-down' : 'bi bi-chevron-right'"></i>
      </div>
      <div v-show="expandedSections.authentication" class="nav-subitems">
        <RouterLink
          v-for="item in navigationItems.authentication"
          :key="item.to"
          :to="item.to"
          class="nav-subitem"
          :class="{ active: $route.path === item.to }"
        >
          <div class="subitem-dot" :class="{ active: $route.path === item.to }"></div>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useSidebar } from '@/composables/useSidebar'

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

// Reactive state for expandable sections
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
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, visibility 0.2s ease;
}

/* Keep icons visible in collapsed state */
.sidebar--collapsed .nav-item-content i.bi {
  opacity: 1;
  visibility: visible;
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
  text-decoration: none;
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