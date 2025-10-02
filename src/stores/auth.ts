import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  const login = async (email: string, password: string) => {
    try {
      isLoading.value = true
      error.value = null
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data - replace with real API call
      user.value = {
        id: '1',
        name: 'John Doe',
        email,
        role: 'admin'
      }
      
      localStorage.setItem('auth_token', 'mock_token_123')
    } catch (err) {
      error.value = 'Login failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('auth_token')
  }

  const checkAuth = () => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      // Mock restored user - replace with real API call
      user.value = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'admin'
      }
    }
  }

  return {
    user: readonly(user),
    isLoading: readonly(isLoading),
    error: readonly(error),
    isAuthenticated,
    isAdmin,
    login,
    logout,
    checkAuth
  }
})