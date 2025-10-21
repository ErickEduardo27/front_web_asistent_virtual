<template>
  <div class="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0">
      <!-- Floating orbs -->
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full opacity-20 animate-float"></div>
      <div class="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-to-r from-pink-400 to-red-600 rounded-full opacity-15 animate-float" style="animation-delay: 2s;"></div>
      <div class="absolute bottom-1/4 left-1/3 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full opacity-25 animate-float" style="animation-delay: 4s;"></div>
      
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
    </div>

    <!-- Login Container -->
    <div class="relative z-10 flex items-center justify-center min-h-screen p-4">
      <div class="w-full max-w-md">
        <!-- Glass Card -->
        <div class="glass rounded-3xl p-8 shadow-2xl backdrop-blur-xl border border-white/20 animate-fadeInUp">
          <!-- Logo/Brand -->
          <div class="text-center mb-8">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 mb-4 animate-bounceIn">
              <Shield class="w-8 h-8 text-white" />
            </div>
            <h1 class="text-3xl font-bold text-white mb-2 animate-fadeInDown" style="animation-delay: 0.2s;">
              Welcome Back
            </h1>
            <p class="text-white/70 animate-fadeInDown" style="animation-delay: 0.3s;">
              Sign in to your account
            </p>
          </div>

          <!-- Login Form -->
          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Email Input -->
            <div class="animate-fadeInLeft" style="animation-delay: 0.4s;">
              <label class="block text-white/80 text-sm font-medium mb-2">
                Email Address
              </label>
              <div class="relative">
                <Mail class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <!-- Password Input -->
            <div class="animate-fadeInRight" style="animation-delay: 0.5s;">
              <label class="block text-white/80 text-sm font-medium mb-2">
                Password
              </label>
              <div class="relative">
                <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  class="w-full pl-12 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white/70 transition-colors"
                >
                  <Eye v-if="showPassword" class="w-5 h-5" />
                  <EyeOff v-else class="w-5 h-5" />
                </button>
              </div>
            </div>

            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between animate-fadeInUp" style="animation-delay: 0.6s;">
              <label class="flex items-center text-white/70 text-sm">
                <input
                  v-model="form.rememberMe"
                  type="checkbox"
                  class="w-4 h-4 text-indigo-600 bg-white/10 border-white/30 rounded focus:ring-indigo-500 focus:ring-2"
                />
                <span class="ml-2">Remember me</span>
              </label>
              <a href="#" class="text-sm text-white/70 hover:text-white transition-colors">
                Forgot password?
              </a>
            </div>

            <!-- Error Message -->
            <div v-if="authStore.error" class="animate-fadeInUp bg-red-500/20 border border-red-400/30 rounded-xl p-3">
              <div class="flex items-center">
                <AlertCircle class="w-5 h-5 text-red-400 mr-2" />
                <span class="text-red-200 text-sm">{{ authStore.error }}</span>
              </div>
            </div>

            <!-- Login Button -->
            <button
              type="submit"
              :disabled="authStore.isLoading || !isFormValid"
              class="w-full relative animate-fadeInUp hover-glow"
              style="animation-delay: 0.7s;"
            >
              <div class="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl p-3 transition-all duration-300 hover:from-indigo-400 hover:via-purple-400 hover:to-pink-400 disabled:opacity-50 disabled:cursor-not-allowed">
                <div v-if="authStore.isLoading" class="flex items-center justify-center">
                  <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  <span class="text-white font-medium">Signing in...</span>
                </div>
                <div v-else class="flex items-center justify-center">
                  <LogIn class="w-5 h-5 text-white mr-2" />
                  <span class="text-white font-medium">Sign In</span>
                </div>
              </div>
            </button>
          </form>

          <!-- Social Login -->
          <div class="mt-8 animate-fadeInUp" style="animation-delay: 0.8s;">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-white/20"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-transparent text-white/60">Or continue with</span>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-3">
              <button class="flex justify-center items-center px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white/70 hover:bg-white/20 hover:text-white transition-all duration-300 backdrop-blur-sm">
                <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button class="flex justify-center items-center px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white/70 hover:bg-white/20 hover:text-white transition-all duration-300 backdrop-blur-sm">
                <Github class="w-5 h-5 mr-2" />
                GitHub
              </button>
            </div>
          </div>

          <!-- Sign up link -->
          <p class="mt-8 text-center text-white/60 animate-fadeInUp" style="animation-delay: 0.9s;">
            Don't have an account?
            <a href="#" class="text-white hover:text-white/80 font-medium transition-colors">
              Sign up now
            </a>
          </p>
        </div>

        <!-- Additional Info -->
        <div class="mt-8 text-center animate-fadeInUp" style="animation-delay: 1s;">
          <p class="text-white/40 text-xs">
            Protected by advanced security & encryption
          </p>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  LogIn, 
  AlertCircle, 
  Shield,
  Github
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const showPassword = ref(false)

const form = ref({
  email: 'admin@example.com',
  password: 'password123',
  rememberMe: false
})

const isFormValid = computed(() => {
  return form.value.email && form.value.password
})

const handleLogin = async () => {
  try {
    await authStore.login({
      email: form.value.email,
      password: form.value.password,
      estado: true
    })
    const redirectTo = route.query.redirect as string || '/rizz-dashboard'
    router.push(redirectTo)
  } catch (error) {
    // Error handled by store
  }
}
</script>

<style scoped>
/* Additional custom styles for the glass effect */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

/* Enhance gradient animation */
.animate-gradient {
  background-size: 200% 200%;
  animation: gradientShift 3s ease infinite;
}

/* Custom hover effects */
.hover-glow:hover {
  filter: drop-shadow(0 0 20px rgba(99, 102, 241, 0.5));
}
</style>