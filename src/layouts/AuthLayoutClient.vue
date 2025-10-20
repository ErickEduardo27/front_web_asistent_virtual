<!-- src/layouts/AuthLayout.vue -->
<template>
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <!-- Switch de tema (puedes moverlo al Topbar si prefieres) -->
      <div class="p-3 d-flex gap-2 justify-content-end bg-light" style="position: absolute; top: 0; right: 0;">
        <button class="btn btn-outline-secondary btn-sm" @click="setTheme()">(Default)</button>
        <button class="btn btn-outline-secondary btn-sm" @click="setTheme('indigo')">Indigo</button>
        <button class="btn btn-outline-secondary btn-sm" @click="setTheme('rose')">Rose</button>
      </div>
      <div class="container py-5">
        <div class="row justify-content-center">
          <div class="col-12 col-md-8 col-lg-4 mx-auto">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </template>
  
  
  <script setup lang="ts">
  import { onMounted } from 'vue'
  
  function setTheme(name?: string) {
    const root = document.documentElement
    if (name) {
      root.setAttribute('data-theme', name)
      localStorage.setItem('theme', name)
    } else {
      root.removeAttribute('data-theme')
      localStorage.removeItem('theme')
    }
  }
  
  onMounted(() => {
    const saved = localStorage.getItem('theme')
    if (saved) document.documentElement.setAttribute('data-theme', saved)
  })
  </script>
  
  <style scoped>
  /* En theme.css ya definimos radios/sombras; esto es opcional */
  </style>