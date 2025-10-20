<!-- src/layouts/DashboardLayout.vue -->
<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Sidebar />
    <Topbar />
    <main class="main-content">
      <div class="p-6 space-y-6 main-content-container" style="max-width: 80rem;margin: 0 auto;">
        <slot/>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Sidebar from '@/shared/Sidebar.vue'
import Topbar from '@/shared/Topbar.vue'
import { useSidebar } from '@/composables/useSidebar'

// Sidebar state management
const { sidebarWidth, isHidden, windowWidth } = useSidebar()

// Dynamic margin based on sidebar state
const mainContentMargin = computed(() => {
  if (windowWidth.value < 1024) return '0px'
  return `${sidebarWidth.value}px`
})
</script>

<style scoped>
/* Main content positioning */
.main-content {
  margin-left: v-bind(mainContentMargin);
  padding-top: 5rem; /* Account for topbar height */
  padding-bottom: 3rem;
  min-height: 100vh;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #f7f9fb;
}
.main-content-container{
  background-color: #fff;
  border-radius: 12px;
  max-width: 80rem;
  margin: 0 auto !important;
}
/* Responsive adjustments */
@media (max-width: 1024px) {
  .main-content {
    margin-left: 0 !important; /* No sidebar margin on smaller screens */
  }
}

/* Ensure proper spacing and layout */
.main-content > div {
  max-width: 100%;
  width: 100%;
}
</style>