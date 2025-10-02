<!-- src/App.vue -->
<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

const route = useRoute()
const layout = computed(() => (route.meta.layout === 'auth' ? AuthLayout : DashboardLayout))

onMounted(() => {
  // dark mode opcional (clase 'dark' en <html>)
  const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
  if (saved === 'dark') document.documentElement.classList.add('dark')
})
</script>

<style>
/* Nada scoped aquí: el layout y tailwind hacen el trabajo */
</style>