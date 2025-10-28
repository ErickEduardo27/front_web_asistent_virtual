import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'
import { buildApiUrl, API_CONFIG } from '@/config/env'

export interface User {
  id: number
  username: string
  nombre: string
  email: string
  estado: boolean
  is_staff: boolean
  perfiles: Perfil[]
  cliente_id: number
}

export interface Perfil {
  id: number
  nombre: string
  descripcion: string
  componentes: Componente[]
}

export interface Componente {
  id: number
  nombre: string
  descripcion: string
  children?: Componente[]
}

export interface LoginRequest {
  /*  username: string
   nombre: string */
  email: string
  password: string
  /* password_confirm: string */
  estado: boolean
}

export interface RegisterRequest {
  username: string
  nombre: string
  email: string
  password: string
  password_confirm: string
  estado: boolean
}

export interface LoginResponse {
  message: string
  token: string
  user: User
  perfiles: Perfil[]
}

export interface RegisterResponse {
  message: string
  token: string
  user: User
  perfiles: Perfil[]
  componentes: Componente[]
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const perfiles = ref<Perfil[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.is_staff === true)

  const login = async (loginData: LoginRequest) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.LOGIN), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Error en el login')
      }

      const data: LoginResponse = await response.json()

      // Guardar datos de autenticación
      user.value = data.user
      token.value = data.token
      perfiles.value = data.perfiles

      // Guardar en localStorage para persistencia
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      localStorage.setItem('auth_perfiles', JSON.stringify(data.perfiles))

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error en el login'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const register = async (registerData: RegisterRequest) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REGISTER), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        // Si hay errores de validación específicos, formatearlos
        if (errorData.email || errorData.username || errorData.password) {
          const errors = Object.entries(errorData)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ')
          throw new Error(errors)
        }
        throw new Error(errorData.message || 'Error en el registro')
      }

      const data: RegisterResponse = await response.json()

      // Guardar datos de autenticación (auto-login después del registro)
      user.value = data.user
      token.value = data.token
      perfiles.value = data.perfiles

      // Guardar en localStorage para persistencia
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      localStorage.setItem('auth_perfiles', JSON.stringify(data.perfiles))

      return data

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error en el registro'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const logout = async () => {

    try {
      isLoading.value = true
      error.value = null

      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.LOGOUT), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token.value}`
        }
      })

      // Eliminar datos de autenticación
      user.value = null
      token.value = null
      perfiles.value = []

      // Eliminan en localStorage para persistencia
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      localStorage.removeItem('auth_perfiles')

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error en el logout'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const checkAuth = () => {
    const storedToken = localStorage.getItem('auth_token')
    const storedUser = localStorage.getItem('auth_user')
    const storedPerfiles = localStorage.getItem('auth_perfiles')

    if (storedToken && storedUser) {
      try {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
        perfiles.value = storedPerfiles ? JSON.parse(storedPerfiles) : []
      } catch (err) {
        // Si hay error al parsear, limpiar datos
        logout()
      }
    }
  }

  const hasPermission = (componenteNombre: string) => {
    if (!perfiles.value.length) return false

    return perfiles.value.some(perfil =>
      perfil.componentes.some(componente =>
        componente.nombre.toLowerCase() === componenteNombre.toLowerCase()
      )
    )
  }

  return {
    user: readonly(user),
    token: readonly(token),
    perfiles: readonly(perfiles),
    isLoading: readonly(isLoading),
    error: readonly(error),
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    checkAuth,
    hasPermission
  }
})
