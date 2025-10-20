<!-- src/shared/Topbar.vue -->
<template>
  <div class="topbar" :class="{ 'topbar--compact': isScrolled }">
    <div class="topbar-container">
      <div class="topbar-content">
        <!-- Left Section -->
        <div class="topbar-left">
          <button class="hamburger-btn" @click="toggleSidebar">
            <i class="bi bi-list"></i>
          </button>
          <h5 class="greeting">
            {{ greeting }}, {{ user?.nombre || 'Usuario' }}!
          </h5>
        </div>

        <!-- Center Section - Search -->
        <div class="topbar-center">
          <div class="search-container">
            <span class="search-icon">
              <i class="bi bi-search"></i>
            </span>
            <input 
              type="text" 
              class="search-input" 
              placeholder="Search here..." 
            />
          </div>
        </div>

        <!-- Right Section -->
        <div class="topbar-right">
          <button class="action-btn">
            <span class="fi fi-us fis"></span>
          </button>
          <button class="action-btn">
            <i class="bi bi-sun"></i>
          </button>
          <button class="action-btn">
            <i class="bi bi-rocket"></i>
          </button>
          
          <!-- User dropdown -->
          <div class="user-dropdown">
            <div class="user-avatar" @click="toggleUserMenu">
              <img 
                :src="userAvatar" 
                :alt="user?.nombre || 'User Avatar'" 
                class="avatar-img"
              />
              <!-- Debug indicator -->
              <!-- <span v-if="showUserMenu" class="debug-indicator">MENU OPEN</span> -->
            </div>
            
            <!-- Dropdown menu -->
            <div v-if="showUserMenu" class="dropdown-menu" @click.stop>
              <div class="dropdown-header">
                <div class="user-info">
                  <div class="user-name">{{ user?.nombre || 'Usuario' }}</div>
                  <div class="user-email">{{ user?.email || 'usuario@example.com' }}</div>
                </div>
              </div>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" @click="goToProfile">
                <i class="bi bi-person me-2"></i>
                Perfil
              </button>
              <button class="dropdown-item" @click="goToSettings">
                <i class="bi bi-gear me-2"></i>
                Configuración
              </button>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item logout-item" @click="handleLogout">
                <i class="bi bi-box-arrow-right me-2"></i>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSidebar } from '@/composables/useSidebar'
import { useAuthStore } from '@/stores/auth'

// Router and auth store
const router = useRouter()
const authStore = useAuthStore()

// Sidebar state management
const { toggleSidebar, sidebarWidth, isHidden, windowWidth } = useSidebar()

// Reactive state
const isScrolled = ref(false)
const showUserMenu = ref(false)

// User data from auth store
const user = computed(() => authStore.user)

// Generate user avatar based on username
const userAvatar = computed(() => {
  if (user.value?.username) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(user.value.nombre)}&background=random&color=fff&size=128`
  }
  return 'https://i.pravatar.cc/44'
})

// Dynamic greeting based on time
const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Buenos días'
  if (hour < 18) return 'Buenas tardes'
  return 'Buenas noches'
})

// Dynamic topbar positioning based on sidebar width
const topbarLeft = computed(() => {
  if (windowWidth.value < 1024) return '0px'
  return `${sidebarWidth.value}px`
})

const topbarWidth = computed(() => {
  if (windowWidth.value < 1024) return '100vw'
  return `calc(100vw - ${sidebarWidth.value}px)`
})

// User menu functions
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const goToProfile = () => {
  showUserMenu.value = false
  router.push('/profile')
}

const goToSettings = () => {
  showUserMenu.value = false
  // Add settings route when available
}

const handleLogout = async () => {
  showUserMenu.value = false
  try {
    await authStore.logout()
    router.push('/auth/login')
  } catch (error) {
    console.error('Error during logout:', error)
    // Even if logout fails, redirect to login
    router.push('/auth/login')
  }
}

// Scroll detection
const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  isScrolled.value = scrollTop > 50 // Trigger after 50px scroll
}

// Close user menu when clicking outside
const handleClickOutside = (event: Event) => {
  if (showUserMenu.value) {
    const target = event.target as HTMLElement
    if (!target.closest('.user-dropdown')) {
      showUserMenu.value = false
    }
  }
}

// Lifecycle hooks
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Base topbar styles */
.topbar {
  position: fixed;
  top: 0;
  left: v-bind(topbarLeft);
  width: v-bind(topbarWidth);
  z-index: 1000;
  background: #f7f9fb;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.topbar-container {
  max-width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  justify-content: center;
  align-items: center;
}

.topbar--compact .topbar-container {
  padding: 0 3rem; /* 2rem reduction on each side */
}

.topbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  max-width: 80rem;
  width: 100%;
}

.topbar--compact .topbar-content {
  padding: 0.75rem 0; /* Reduced padding when compact */
}

/* Left section */
.topbar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 50%;
  color: #64748b;
  transition: all 0.2s ease;
  cursor: pointer;
}

.hamburger-btn:hover {
  background: #e2e8f0;
  color: #475569;
}

.greeting {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  transition: all 0.3s ease;
}

.topbar--compact .greeting {
  font-size: 1rem; /* Slightly smaller when compact */
}

/* Center section - Search */
.topbar-center {
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 32rem;
  margin: 0 1rem;
}

.search-container {
  position: relative;
  width: 100%;
  max-width: 24rem;
  transition: all 0.3s ease;
}

.topbar--compact .search-container {
  max-width: 20rem; /* Smaller search when compact */
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 0.75rem 0.75rem 0.75rem 2.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 9999px;
  font-size: 0.875rem;
  color: #1e293b;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-input::placeholder {
  color: #9ca3af;
}

/* Right section */
.topbar-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 50%;
  color: #64748b;
  transition: all 0.2s ease;
  cursor: pointer;
}

.action-btn:hover {
  background: #e2e8f0;
  color: #475569;
}

.user-dropdown {
  position: relative;
  margin-left: 0.5rem;
}

.user-avatar {
  cursor: pointer;
  transition: all 0.3s ease;
}

.user-avatar:hover {
  transform: scale(1.05);
}

.avatar-img {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
  object-fit: cover;
  transition: all 0.3s ease;
}

/* Dropdown menu styles */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background: white;
  /* border: 3px solid #7c7c7c; */
  border-radius: 0.75rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  min-width: 16rem;
  z-index: 99999;
  overflow: visible;
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  transition: all 0.2s ease-in-out;
  display: block !important;
}

.dropdown-header {
  padding: 1rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.user-info {
  text-align: left;
}

.user-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.user-email {
  color: #64748b;
  font-size: 0.75rem;
}

.dropdown-item {
  width: 100%;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  text-align: left;
  color: #374151;
  font-size: 0.875rem;
  transition: background-color 0.2s ease;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.dropdown-item:hover {
  background: #f8fafc;
}

.logout-item {
  color: #dc2626 !important;
  font-weight: 500;
  border-top: 1px solid #fee2e2;
}

.logout-item:hover {
  background: #fef2f2 !important;
  color: #b91c1c !important;
  transform: none;
}

.logout-item i {
  color: inherit;
}

.dropdown-divider {
  height: 1px;
  background: #e2e8f0;
  margin: 0;
}

.topbar--compact .avatar-img {
  width: 2.5rem;
  height: 2.5rem; /* Slightly smaller when compact */
}

/* Responsive design */
@media (max-width: 1024px) {
  .topbar {
    left: 0 !important;
    width: 100vw !important;
  }
  
  .topbar-container {
    padding: 0 0.5rem;
  }
  
  .topbar--compact .topbar-container {
    padding: 0 1.5rem; /* Less reduction on mobile */
  }
}

@media (max-width: 768px) {
  .topbar-center {
    display: none; /* Hide search on mobile */
  }
  
  .greeting {
    font-size: 1rem;
  }
  
  .topbar--compact .greeting {
    font-size: 0.875rem;
  }
}

@media (max-width: 640px) {
  .topbar-right .action-btn {
    width: 2.25rem;
    height: 2.25rem;
  }
  
  .avatar-img {
    width: 2.5rem;
    height: 2.5rem;
  }
  
  .topbar--compact .avatar-img {
    width: 2.25rem;
    height: 2.25rem;
  }
}

/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Add padding to main content area to account for fixed topbar and sidebar */
.main-content {
  margin-left: 260px; /* Account for sidebar width */
  padding-top: 5rem; /* Account for topbar height */
  transition: all 0.3s ease;
}

.topbar--compact ~ .main-content {
  padding-top: 4rem; /* Reduced padding when compact */
}

/* Responsive adjustments for main content */
@media (max-width: 1024px) {
  .main-content {
    margin-left: 0; /* No sidebar margin on smaller screens */
  }
}
</style>