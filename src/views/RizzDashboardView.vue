<template>
  <div class="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
    <!-- Sidebar -->
    <RizzSidebar />
    
    <!-- Main Content -->
    <div class="flex-1 ml-64 p-6 space-y-6">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <div class="animate-fadeInDown">
          <h1 class="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p class="text-white/60">Welcome back! Here's what's happening today.</p>
        </div>
        
        <div class="flex items-center space-x-4 animate-fadeInDown" style="animation-delay: 0.1s;">
          <!-- Search -->
          <div class="relative">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
            <input
              type="text"
              placeholder="Search..."
              class="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm w-64"
            />
          </div>
          
          <!-- Notifications -->
          <div class="relative">
            <button class="p-2 bg-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 hover-lift">
              <Bell class="w-5 h-5" />
              <span class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </button>
          </div>
          
          <!-- Profile -->
          <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center cursor-pointer hover-scale">
            <User class="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div 
          v-for="(stat, index) in stats" 
          :key="stat.title"
          class="glass rounded-2xl p-6 border border-white/10 hover-lift hover-glow animate-fadeInUp"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex items-center justify-between mb-4">
            <div :class="`p-3 rounded-xl bg-gradient-to-r ${stat.gradient}`">
              <component :is="stat.icon" class="w-6 h-6 text-white" />
            </div>
            <div class="text-right">
              <div :class="`text-xs px-2 py-1 rounded-full ${stat.changeColor}`">
                {{ stat.change }}
              </div>
            </div>
          </div>
          
          <div>
            <h3 class="text-white/60 text-sm font-medium mb-1">{{ stat.title }}</h3>
            <p class="text-2xl font-bold text-white mb-2">{{ stat.value }}</p>
            <p class="text-white/50 text-xs">{{ stat.description }}</p>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Revenue Chart -->
        <div class="glass rounded-2xl p-6 border border-white/10 animate-fadeInLeft">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-semibold text-white mb-1">Revenue Analytics</h3>
              <p class="text-white/60 text-sm">Monthly performance overview</p>
            </div>
            <div class="flex space-x-2">
              <button class="px-3 py-1 text-xs bg-indigo-500 text-white rounded-lg">12M</button>
              <button class="px-3 py-1 text-xs bg-white/10 text-white/60 rounded-lg">6M</button>
              <button class="px-3 py-1 text-xs bg-white/10 text-white/60 rounded-lg">3M</button>
            </div>
          </div>
          <RizzLineChart 
            :data="revenueData"
            :height="300"
            color="#8B5CF6"
          />
        </div>

        <!-- User Growth Chart -->
        <div class="glass rounded-2xl p-6 border border-white/10 animate-fadeInRight">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-semibold text-white mb-1">User Growth</h3>
              <p class="text-white/60 text-sm">Active users this week</p>
            </div>
            <TrendingUp class="w-5 h-5 text-green-400" />
          </div>
          <RizzAreaChart 
            :data="userGrowthData"
            :height="300"
            color="#10B981"
          />
        </div>
      </div>

      <!-- Activity & Sales Row -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Recent Activity -->
        <div class="lg:col-span-2 glass rounded-2xl p-6 border border-white/10 animate-fadeInUp">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-semibold text-white">Recent Activity</h3>
            <button class="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
              View all
            </button>
          </div>
          
          <div class="space-y-4">
            <div 
              v-for="(activity, index) in recentActivities" 
              :key="activity.id"
              class="flex items-center space-x-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 animate-fadeInLeft"
              :style="{ animationDelay: `${index * 0.1}s` }"
            >
              <div :class="`p-2 rounded-xl bg-gradient-to-r ${activity.gradient}`">
                <component :is="activity.icon" class="w-4 h-4 text-white" />
              </div>
              <div class="flex-1">
                <p class="text-white text-sm font-medium">{{ activity.title }}</p>
                <p class="text-white/60 text-xs">{{ activity.description }}</p>
              </div>
              <div class="text-right">
                <p class="text-white/50 text-xs">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Top Sales -->
        <div class="glass rounded-2xl p-6 border border-white/10 animate-fadeInRight">
          <h3 class="text-xl font-semibold text-white mb-6">Top Products</h3>
          
          <div class="space-y-4">
            <div 
              v-for="(product, index) in topProducts" 
              :key="product.id"
              class="flex items-center space-x-3 animate-fadeInUp"
              :style="{ animationDelay: `${index * 0.1}s` }"
            >
              <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                {{ index + 1 }}
              </div>
              <div class="flex-1">
                <p class="text-white text-sm font-medium">{{ product.name }}</p>
                <p class="text-white/60 text-xs">{{ product.sales }} sales</p>
              </div>
              <div class="text-right">
                <p class="text-white font-medium">${{ product.revenue }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="mt-8">
        <h3 class="text-xl font-semibold text-white mb-4 animate-fadeInUp">Quick Actions</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            v-for="(action, index) in quickActions" 
            :key="action.title"
            class="glass rounded-xl p-4 border border-white/10 hover:bg-white/10 hover-lift transition-all duration-300 group animate-fadeInUp"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <component 
              :is="action.icon" 
              class="w-8 h-8 text-white/70 group-hover:text-white mb-2 group-hover:scale-110 transition-all duration-300 mx-auto" 
            />
            <p class="text-white/70 group-hover:text-white text-sm font-medium transition-colors">
              {{ action.title }}
            </p>
          </button>
        </div>
      </div>
    </div>

    <!-- Floating Action Button -->
    <button class="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-2xl hover:shadow-indigo-500/25 hover:scale-110 transition-all duration-300 flex items-center justify-center animate-bounceIn">
      <Plus class="w-6 h-6 text-white" />
    </button>

    <!-- Background Effects -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-violet-600/10 rounded-full blur-3xl animate-float" style="animation-delay: 2s;"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import RizzSidebar from '@/components/layout/RizzSidebar.vue'
import RizzLineChart from '@/components/charts/RizzLineChart.vue'
import RizzAreaChart from '@/components/charts/RizzAreaChart.vue'
import {
  Search,
  Bell,
  User,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  ShoppingCart,
  BarChart3,
  UserPlus,
  FileText,
  Settings,
  Plus,
  Package,
  Target,
  Zap,
  Calendar
} from 'lucide-vue-next'
import type { ChartDataPoint } from '@/types'

const authStore = useAuthStore()
const themeStore = useThemeStore()

const stats = ref([
  {
    title: 'Total Revenue',
    value: '$54,239',
    change: '+12.5%',
    changeColor: 'bg-green-500/20 text-green-400',
    description: 'vs last month',
    icon: DollarSign,
    gradient: 'from-green-500 to-emerald-600'
  },
  {
    title: 'Active Users',
    value: '12,847',
    change: '+8.2%',
    changeColor: 'bg-blue-500/20 text-blue-400',
    description: 'vs last month',
    icon: Users,
    gradient: 'from-blue-500 to-indigo-600'
  },
  {
    title: 'Orders',
    value: '2,847',
    change: '+24.1%',
    changeColor: 'bg-purple-500/20 text-purple-400',
    description: 'vs last month',
    icon: ShoppingCart,
    gradient: 'from-purple-500 to-pink-600'
  },
  {
    title: 'Conversion',
    value: '3.24%',
    change: '-2.1%',
    changeColor: 'bg-red-500/20 text-red-400',
    description: 'vs last month',
    icon: BarChart3,
    gradient: 'from-orange-500 to-red-600'
  }
])

const revenueData = ref<ChartDataPoint[]>([
  { x: 'Jan', y: 45000 },
  { x: 'Feb', y: 52000 },
  { x: 'Mar', y: 48000 },
  { x: 'Apr', y: 61000 },
  { x: 'May', y: 55000 },
  { x: 'Jun', y: 67000 },
  { x: 'Jul', y: 72000 },
  { x: 'Aug', y: 68000 },
  { x: 'Sep', y: 75000 },
  { x: 'Oct', y: 82000 },
  { x: 'Nov', y: 79000 },
  { x: 'Dec', y: 88000 }
])

const userGrowthData = ref<ChartDataPoint[]>([
  { x: 'Mon', y: 12000 },
  { x: 'Tue', y: 15000 },
  { x: 'Wed', y: 18000 },
  { x: 'Thu', y: 22000 },
  { x: 'Fri', y: 25000 },
  { x: 'Sat', y: 21000 },
  { x: 'Sun', y: 19000 }
])

const recentActivities = ref([
  {
    id: 1,
    title: 'New user registration',
    description: 'sarah.johnson@example.com joined',
    time: '2 minutes ago',
    icon: UserPlus,
    gradient: 'from-green-500 to-emerald-600'
  },
  {
    id: 2,
    title: 'Order completed',
    description: '#ORD-2847 - $234.50',
    time: '5 minutes ago',
    icon: ShoppingCart,
    gradient: 'from-blue-500 to-indigo-600'
  },
  {
    id: 3,
    title: 'System backup',
    description: 'Daily backup completed successfully',
    time: '1 hour ago',
    icon: Settings,
    gradient: 'from-purple-500 to-pink-600'
  },
  {
    id: 4,
    title: 'New report generated',
    description: 'Monthly analytics report',
    time: '2 hours ago',
    icon: FileText,
    gradient: 'from-orange-500 to-red-600'
  }
])

const topProducts = ref([
  {
    id: 1,
    name: 'Premium Dashboard',
    sales: 1247,
    revenue: '12,450'
  },
  {
    id: 2,
    name: 'Analytics Pro',
    sales: 987,
    revenue: '9,870'
  },
  {
    id: 3,
    name: 'UI Kit Bundle',
    sales: 654,
    revenue: '6,540'
  },
  {
    id: 4,
    name: 'Admin Template',
    sales: 432,
    revenue: '4,320'
  }
])

const quickActions = ref([
  {
    title: 'Add User',
    icon: UserPlus
  },
  {
    title: 'Create Order',
    icon: Package
  },
  {
    title: 'View Reports',
    icon: BarChart3
  },
  {
    title: 'Schedule',
    icon: Calendar
  }
])

onMounted(() => {
  themeStore.initTheme()
})
</script>

<style scoped>
/* Custom scrollbar for the main content */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* Glass effect enhancement */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
</style>