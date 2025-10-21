<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-neutral-900">
          Sign in to your account
        </h2>
        <p class="mt-2 text-center text-sm text-neutral-600">
          Or
          <router-link to="/" class="font-medium text-primary-600 hover:text-primary-500">
            go back to home
          </router-link>
        </p>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <div class="space-y-4">
          <BaseInput
            id="email"
            v-model="form.email"
            type="email"
            label="Email address"
            placeholder="Enter your email"
            required
            :error="errors.email"
            :prefix-icon="Mail"
          />
          
          <BaseInput
            id="password"
            v-model="form.password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            required
            :error="errors.password"
            :prefix-icon="Lock"
          />
        </div>

        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input
              id="remember-me"
              v-model="form.rememberMe"
              type="checkbox"
              class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
            >
            <label for="remember-me" class="ml-2 block text-sm text-neutral-900">
              Remember me
            </label>
          </div>

          <div class="text-sm">
            <a href="#" class="font-medium text-primary-600 hover:text-primary-500">
              Forgot your password?
            </a>
          </div>
        </div>

        <BaseButton
          type="submit"
          variant="primary"
          size="lg"
          full-width
          :loading="authStore.isLoading"
          :disabled="!isFormValid"
        >
          Sign in
        </BaseButton>

        <div v-if="authStore.error" class="rounded-md bg-error-50 p-4">
          <div class="flex">
            <AlertCircle class="h-5 w-5 text-error-400" />
            <div class="ml-3">
              <h3 class="text-sm font-medium text-error-800">
                Authentication Error
              </h3>
              <div class="mt-2 text-sm text-error-700">
                {{ authStore.error }}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Mail, Lock, AlertCircle } from 'lucide-vue-next'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({
  email: 'admin@example.com',
  password: 'password123',
  rememberMe: false
})

const errors = ref({
  email: '',
  password: ''
})

const isFormValid = computed(() => {
  return form.value.email && form.value.password && !errors.value.email && !errors.value.password
})

const validateForm = () => {
  errors.value.email = ''
  errors.value.password = ''

  if (!form.value.email) {
    errors.value.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'Email is invalid'
  }

  if (!form.value.password) {
    errors.value.password = 'Password is required'
  } else if (form.value.password.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
  }

  return !errors.value.email && !errors.value.password
}

const handleLogin = async () => {
  if (!validateForm()) return

  try {
    await authStore.login({
      email: form.value.email,
      password: form.value.password,
      estado: true
    })
    
    const redirectTo = route.query.redirect as string || '/dashboard'
    router.push(redirectTo)
  } catch (error) {
    // Error is handled by the store
  }
}
</script>