<template>
  <div class="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 border-r border-white/10 backdrop-blur-xl z-30">
    <div class="flex flex-col h-full">
      <!-- Logo Section -->
      <div class="p-6 border-b border-white/10">
        <div class="flex items-center space-x-3 animate-fadeInDown">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap class="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 class="text-xl font-bold text-white">Rizz</h1>
            <p class="text-xs text-white/60">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 px-4 py-6 space-y-2">
        <div 
          v-for="(item, index) in navigationItems" 
          :key="item.name"
          class="animate-fadeInLeft"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <router-link
            :to="item.path"
            :class="[
              'flex items-center px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden',
              isActiveRoute(item.path)
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            ]"
          >
            <!-- Active indicator -->
            <div 
              v-if="isActiveRoute(item.path)"
              class="absolute left-0 top-0 w-1 h-full bg-white rounded-r-full animate-scaleIn"
            ></div>
            
            <!-- Icon -->
            <component 
              :is="item.icon" 
              class="w-5 h-5 mr-3 transition-transform duration-300 group-hover:scale-110"
            />
            
            <!-- Text -->
            <span class="font-medium">{{ item.name }}</span>
            
            <!-- Badge -->
            <span 
              v-if="item.badge" 
              class="ml-auto px-2 py-1 text-xs bg-red-500 text-white rounded-full animate-pulse"
            >
              {{ item.badge }}
            </span>

            <!-- Hover effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </router-link>
        </div>
      </nav>

      <!-- User Section -->
      <div class="p-4 border-t border-white/10">
        <div class="flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group animate-fadeInUp">
          <div class="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center">
            <User class="w-5 h-5 text-white" />
          </div>
          <div class="flex-1">
            <p class="text-white text-sm font-medium">{{ authStore.user?.nombre }}</p>
            <p class="text-white/60 text-xs">{{ authStore.user?.email }}</p>
          </div>
          <ChevronRight class="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
        </div>

        <!-- Quick Actions -->
        <div class="flex justify-between mt-4 space-x-2">
          <button 
            @click="toggleTheme"
            class="flex-1 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all duration-300 hover-lift"
          >
            <Sun v-if="themeStore.isDark" class="w-4 h-4 mx-auto" />
            <Moon v-else class="w-4 h-4 mx-auto" />
          </button>
          <button class="flex-1 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all duration-300 hover-lift">
            <Settings class="w-4 h-4 mx-auto" />
          </button>
          <button 
            @click="authStore.logout"
            class="flex-1 p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-white/70 hover:text-red-400 transition-all duration-300 hover-lift"
          >
            <LogOut class="w-4 h-4 mx-auto" />
          </button>
        </div>
      </div>
    </div>

    <!-- Decorative gradient -->
    <div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import {
  Zap,
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  User,
  Bell,
  FileText,
  Calendar,
  Wallet,
  TrendingUp,
  Shield,
  ChevronRight,
  Sun,
  Moon,
  LogOut
} from 'lucide-vue-next'

const route = useRoute()
const authStore = useAuthStore()
const themeStore = useThemeStore()

const navigationItems = [
  {
    name: 'Dashboard',
    path: '/rizz-dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'Analytics',
    path: '/analytics',
    icon: BarChart3,
    badge: '2'
  },
  {
    name: 'Users',
    path: '/users',
    icon: Users
  },
  {
    name: 'Orders',
    path: '/orders',
    icon: ShoppingCart,
    badge: '5'
  },
  {
    name: 'Revenue',
    path: '/revenue',
    icon: TrendingUp
  },
  {
    name: 'Calendar',
    path: '/calendar',
    icon: Calendar
  },
  {
    name: 'Reports',
    path: '/reports',
    icon: FileText
  },
  {
    name: 'Wallet',
    path: '/wallet',
    icon: Wallet
  },
  {
    name: 'Notifications',
    path: '/notifications',
    icon: Bell,
    badge: '3'
  },
  {
    name: 'Security',
    path: '/security',
    icon: Shield
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: Settings
  }
]

const isActiveRoute = (path: string) => {
  return route.path === path
}

const toggleTheme = () => {
  themeStore.setTheme(themeStore.isDark ? 'light' : 'dark')
}
</script>

<style scoped>
/* Custom scrollbar */
nav::-webkit-scrollbar {
  width: 4px;
}

nav::-webkit-scrollbar-track {
  background: transparent;
}

nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}

nav::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>