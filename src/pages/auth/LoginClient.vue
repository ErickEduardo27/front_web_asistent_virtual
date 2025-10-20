<!-- src/pages/auth/Login.vue -->
<template>
    <div class="card shadow-sm border-0 rounded-4 overflow-hidden">
  
      <!-- Header “branding” -->
      <div class="bg-dark text-white text-center p-4">
        <div class="d-inline-flex align-items-center justify-content-center bg-success rounded-circle" style="width:56px;height:56px;">
          <i class="bi bi-emoji-smile fs-4"></i>
        </div>
        <h5 class="mt-3 mb-0 fw-bold">Bienvenido</h5>
        <small class="text-white-50">Inicia sesión para continuar</small>
      </div>
  
      <div class="card-body p-4 p-md-5">
        <!-- Error Message -->
        <div v-if="error" class="alert alert-danger alert-sm mb-3" role="alert">
          <i class="bi bi-exclamation-triangle me-2"></i>
          {{ error }}
        </div>
  
        <!-- Email -->
        <label for="emailInput" class="text-muted m-1">DNI</label>
        <input 
          v-model="email"
          class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
          id="emailInput" 
          placeholder="88778777"
        >
  
        <!-- Password -->
        <!-- <label for="passwordInput" class="text-muted m-1">Password</label>
        <input 
          v-model="password" 
          type="password" 
          class="form-control form-control-sm rounded-2 py-2 px-3 mb-3"  
          id="passwordInput" 
          placeholder="••••••••" 
          required
        > -->
  
        <!-- Remember & forgot -->

  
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
            {{ isLoading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
          </button>
  
        </div>
  
        <!-- CTA registro -->
        <p class="text-center mt-3 mb-2 small">
          Tienes algún problema?
          <a href="#" class="text-decoration-none fw-semibold">Comunicate con el soporte</a>
        </p>
  
        <!-- Social -->
        <!-- <div class="text-center">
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
        </div> -->
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'
  import type { LoginRequest } from '@/stores/auth'
import { ClienteService } from '@/services/cliente'
import { ReniecService } from '@/services/reniec'
import { perfilService, usuarioService } from '@/services'
import type { Perfil } from '@/services/perfil'

  const router = useRouter()
  const route = useRoute()
  const authStore = useAuthStore()

  const reniecService = new ReniecService()
  const clienteService = new ClienteService()
  // Form data
  const username = ref('')
  const nombre = ref('')
  const email = ref('')
  const password = ref('')
  const passwordConfirm = ref('')
  const remember = ref(false)
  const perfiles = ref<Perfil[]>([])
  const selectedPerfil = ref(1)
  // Error handling
  const error = computed(() => authStore.error)
  const isLoading = computed(() => authStore.isLoading)
  
  const loadPerfiles = async () => {
    try {
      perfiles.value = await perfilService.getActive()
    } catch (error) {
      console.error('Error cargando perfiles:', error)
    }
  }

  const login = async () => {
    try {
      // Validar campos requeridos
      if (!email.value ) {
        throw new Error('DNI son requeridos')
      }
      
      const response = await clienteService.getByDNI(email.value)
      
      console.log(response, 'response')
      
      let clienteId: number
      const perfilSolicitante = perfiles.value.find(perfil => perfil.nombre === 'Solicitante')
      console.log(perfilSolicitante?.id, 'perfilSolicitante')
      
      if (!response.cliente) {
        // Cliente no existe, crear desde RENIEC
        const clienteReniec = await reniecService.getByDNI(email.value)
        
        const usuarioResponse = await authStore.register({
          username: clienteReniec.numeroDocumento,
          nombre: clienteReniec.nombreCompleto,
          email: `${clienteReniec.numeroDocumento}@cliente.com`,
          password: clienteReniec.numeroDocumento,
          password_confirm: clienteReniec.numeroDocumento,
          estado: true
        })

        await perfilService.assignToUser({
          usuario: usuarioResponse.user.id,
          perfil: perfilSolicitante?.id as number
        })
        
        // Crear cliente
        const nuevoCliente = await clienteService.create({
          dni: clienteReniec.numeroDocumento,
          nombre: clienteReniec.nombreCompleto,
          usuario: usuarioResponse.user.id
        })
        
        clienteId = nuevoCliente.id!
        
        // Hacer login automático con el usuario recién creado
        await authStore.login({
          email: `${clienteReniec.numeroDocumento}@cliente.com`,
          password: clienteReniec.numeroDocumento,
          estado: true
        })
      } else {
        // Cliente ya existe, hacer login
        clienteId = response.cliente.id
        
        await authStore.login({
          email: `${email.value}@cliente.com`,
          password: email.value,
          estado: true
        })
      }
      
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
  onMounted(() => {
    loadPerfiles()
  })
  </script>
  
  <style scoped>
  /* En theme.css ya definimos radios/sombras; esto es opcional */
  </style>