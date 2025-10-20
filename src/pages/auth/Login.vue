<!-- src/pages/auth/Login.vue -->
<template>
  <div class="card shadow-sm border-0 rounded-4 overflow-hidden">

    <!-- Header “branding” -->
    <div class="bg-dark text-white text-center p-4">
      <div class="d-inline-flex align-items-center justify-content-center bg-success rounded-circle" style="width:56px;height:56px;">
        <i class="bi bi-emoji-smile fs-4"></i>
      </div>
      <h5 class="mt-3 mb-0 fw-bold">Let's Get Started</h5>
      <small class="text-white-50">Sign in to continue</small>
    </div>

    <div class="card-body p-4 p-md-5">
      <!-- Error Message -->
      <div v-if="error" class="alert alert-danger alert-sm mb-3" role="alert">
        <i class="bi bi-exclamation-triangle me-2"></i>
        {{ error }}
      </div>

      <!-- Username -->
     <!--  <label for="usernameInput" class="text-muted m-1">Username</label>
      <input 
        v-model="username" 
        type="text" 
        class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
        id="usernameInput" 
        placeholder="anibal_smith" 
        required
      > -->

      <!-- Nombre -->
      <!-- <label for="nombreInput" class="text-muted m-1">Nombre</label>
      <input 
        v-model="nombre" 
        type="text" 
        class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
        id="nombreInput" 
        placeholder="Anibal Smith" 
      > -->

      <!-- Email -->
      <label for="emailInput" class="text-muted m-1">Email</label>
      <input 
        v-model="email" 
        type="email" 
        class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
        id="emailInput" 
        placeholder="anibal.smith@example.com" 
      >

      <!-- Password -->
      <label for="passwordInput" class="text-muted m-1">Password</label>
      <input 
        v-model="password" 
        type="password" 
        class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
        id="passwordInput" 
        placeholder="••••••••" 
        required
      >

      <!-- Confirm Password -->
     <!--  <label for="passwordConfirmInput" class="text-muted m-1">Confirmar Password</label>
      <input 
        v-model="passwordConfirm" 
        type="password" 
        class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
        id="passwordConfirmInput" 
        placeholder="••••••••" 
        required
      > -->

      <!-- Remember & forgot -->
      <div class="d-flex align-items-center justify-content-between mb-3">
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" id="rememberSwitch" v-model="remember">
          <label class="form-check-label" for="rememberSwitch">Remember me</label>
        </div>
        <a href="#" class="small text-decoration-none">Forgot password?</a>
      </div>

      <!-- Botones -->
      <div class="d-grid gap-2">
        <!-- Botón login -->
        <button 
          @click="login" 
          class="btn btn-primary btn-sm py-2 rounded-3 fw-semibold"
          :disabled="isLoading"
        >
          <span v-if="isLoading" class="spinner-border spinner-border-sm me-2" role="status"></span>
          <i v-else class="bi bi-box-arrow-in-right me-1"></i>
          {{ isLoading ? 'Iniciando sesión...' : 'Log In' }}
        </button>

        <!-- Botón para datos de ejemplo -->
        <button 
          @click="loginWithExampleData" 
          type="button"
          class="btn btn-outline-secondary btn-sm py-2 rounded-3"
          :disabled="isLoading"
        >
          <i class="bi bi-person-check me-1"></i>
          Usar datos de ejemplo
        </button>
      </div>

      <!-- CTA registro -->
      <p class="text-center mt-3 mb-2 small">
        Don’t have an account?
        <a href="#" class="text-decoration-none fw-semibold">Free Register</a>
      </p>

      <!-- Social -->
      <div class="text-center">
        <small class="text-muted d-block mb-2">Or Login With</small>
        <div class="d-flex justify-content-center gap-2">
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-3">
            <i class="bi bi-facebook me-1"></i> Facebook
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-3">
            <i class="bi bi-twitter-x me-1"></i> X
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-3">
            <i class="bi bi-google me-1"></i> Google
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { LoginRequest } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// Form data
const username = ref('')
const nombre = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const remember = ref(false)

// Error handling
const error = computed(() => authStore.error)
const isLoading = computed(() => authStore.isLoading)

const login = async () => {
  try {
    // Validar campos requeridos
    if (!email.value || !password.value) {
      throw new Error('Username y password son requeridos')
    }

    // Validar que las contraseñas coincidan
   /*  if (password.value !== passwordConfirm.value) {
      throw new Error('Las contraseñas no coinciden')
    } */

    // Preparar datos para el login
    const loginData: LoginRequest = {
      /* nombre: nombre.value || username.value, */
      email: email.value || `${username.value}@example.com`,
      password: password.value,
     /*  password_confirm: passwordConfirm.value, */
      estado: true
    }

    // Realizar login
    await authStore.login(loginData)

    // Redirigir a la ruta original o al dashboard
    const redirectPath = route.query.redirect as string || '/dashboard'
    if(authStore.perfiles[0].nombre == 'Solicitante') {
      console.log('Solicitante ingreso')
      router.push('/ticket-cliente')
    } else {
      router.push(redirectPath)
    }

  } catch (err) {
    console.error('Error en login:', err)
    // El error ya está manejado en el store
  }
}

// Login con datos de ejemplo para testing
const loginWithExampleData = () => {
  username.value = 'anibal_smith'
  nombre.value = 'Anibal Smith'
  email.value = 'anibal.smith@example.com'
  password.value = 'Eli-edu4655'
  passwordConfirm.value = 'Eli-edu4655'
}

</script>

<style scoped>
/* En theme.css ya definimos radios/sombras; esto es opcional */
</style>