<template>
  <div class="min-h-screen bg-neutral-50 p-6">
    <div class="max-w-7xl mx-auto space-y-6">
      <!-- Header -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-neutral-900">Dashboard</h1>
            <p class="text-neutral-600 mt-1">Welcome back! Here's your overview.</p>
          </div>
          
          <div class="flex items-center space-x-4">
            <BaseButton @click="toggleTheme" variant="ghost" :icon="themeStore.isDark ? Sun : Moon">
              {{ themeStore.isDark ? 'Light' : 'Dark' }} Mode
            </BaseButton>
            
            <BaseButton @click="authStore.logout" variant="secondary">
              Logout
            </BaseButton>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <div :class="`p-3 rounded-lg ${stat.color}`">
              <component :is="stat.icon" class="h-6 w-6 text-white" />
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-neutral-600">{{ stat.label }}</p>
              <p class="text-2xl font-bold text-neutral-900">{{ stat.value }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Line Chart -->
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-lg font-semibold text-neutral-900 mb-4">Revenue Trend</h2>
          <LineChart 
            :data="revenueData"
            :height="300"
            title="Revenue"
            x-axis-title="Month"
            y-axis-title="Revenue ($)"
            color="#10B981"
          />
        </div>

        <!-- User Activity -->
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-lg font-semibold text-neutral-900 mb-4">User Activity</h2>
          <LineChart 
            :data="userActivityData"
            :height="300"
            title="Active Users"
            x-axis-title="Date"
            y-axis-title="Users"
            color="#3B82F6"
          />
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <div v-for="activity in recentActivity" :key="activity.id" class="flex items-center space-x-4 p-3 hover:bg-neutral-50 rounded-lg transition-colors">
            <div :class="`p-2 rounded-full ${activity.color}`">
              <component :is="activity.icon" class="h-4 w-4 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-medium text-neutral-900">{{ activity.title }}</p>
              <p class="text-sm text-neutral-600">{{ activity.description }}</p>
            </div>
            <span class="text-xs text-neutral-500">{{ activity.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { Sun, Moon, Users, DollarSign, ShoppingCart, TrendingUp, User, Settings, Bell } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
import LineChart from '@/components/charts/LineChart.vue'
import type { ChartDataPoint } from '@/types'

const authStore = useAuthStore()
const themeStore = useThemeStore()

const toggleTheme = () => {
  themeStore.setTheme(themeStore.isDark ? 'light' : 'dark')
}

const stats = ref([
  {
    label: 'Total Users',
    value: '10,482',
    icon: Users,
    color: 'bg-primary-500'
  },
  {
    label: 'Revenue',
    value: '$24,780',
    icon: DollarSign,
    color: 'bg-success-500'
  },
  {
    label: 'Orders',
    value: '1,428',
    icon: ShoppingCart,
    color: 'bg-warning-500'
  },
  {
    label: 'Growth',
    value: '+12.5%',
    icon: TrendingUp,
    color: 'bg-info-500'
  }
])

const revenueData = ref<ChartDataPoint[]>([
  { x: 'Jan', y: 4000 },
  { x: 'Feb', y: 3000 },
  { x: 'Mar', y: 5000 },
  { x: 'Apr', y: 4500 },
  { x: 'May', y: 6000 },
  { x: 'Jun', y: 5500 },
  { x: 'Jul', y: 7000 }
])

const userActivityData = ref<ChartDataPoint[]>([
  { x: 'Mon', y: 120 },
  { x: 'Tue', y: 150 },
  { x: 'Wed', y: 180 },
  { x: 'Thu', y: 220 },
  { x: 'Fri', y: 200 },
  { x: 'Sat', y: 170 },
  { x: 'Sun', y: 140 }
])

const recentActivity = ref([
  {
    id: 1,
    title: 'New user registered',
    description: 'john.doe@example.com joined the platform',
    time: '2 minutes ago',
    icon: User,
    color: 'bg-primary-500'
  },
  {
    id: 2,
    title: 'System updated',
    description: 'Database migration completed successfully',
    time: '1 hour ago',
    icon: Settings,
    color: 'bg-success-500'
  },
  {
    id: 3,
    title: 'Alert triggered',
    description: 'High memory usage detected on server 2',
    time: '3 hours ago',
    icon: Bell,
    color: 'bg-warning-500'
  }
])

onMounted(() => {
  // Initialize theme
  themeStore.initTheme()
})
</script>