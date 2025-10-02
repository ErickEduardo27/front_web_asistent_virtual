<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-50">
    <div class="max-w-md w-full text-center">
      <div class="mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-error-100 rounded-full mb-4">
          <AlertTriangle class="w-8 h-8 text-error-600" />
        </div>
        <h1 class="text-6xl font-bold text-neutral-900 mb-2">404</h1>
        <h2 class="text-2xl font-semibold text-neutral-700 mb-4">Page Not Found</h2>
        <p class="text-neutral-600 mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
      </div>
      
      <div class="space-y-4">
        <BaseButton 
          @click="$router.push('/')"
          variant="primary"
          size="lg"
          :icon="Home"
        >
          Go Home
        </BaseButton>
        
        <BaseButton 
          @click="$router.go(-1)"
          variant="ghost"
          size="lg"
          :icon="ArrowLeft"
        >
          Go Back
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangle, Home, ArrowLeft } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
</script>