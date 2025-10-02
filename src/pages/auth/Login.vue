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
      <!-- Usuario -->
        <label for="emailInput" class="text-muted m-1 ">Username</label>
        <input v-model="email" type="email" class="form-control form-control-sm  rounded-2 py-2 px-3"  id="emailInput" placeholder="name@example.com" required>


      <!-- Password -->
      <label for="passwordInput" class="text-muted m-1 my-2" >Password</label>
        <input v-model="password" type="password" class="form-control form-control-sm rounded-2 mb-3 py-2 px-3"  aria-label=".form-control-sm example" id="passwordInput" placeholder="••••••••" required>
        <!-- <input class="form-control" type="text" placeholder="Default input" aria-label="default input example"> -->
        

      <!-- Remember & forgot -->
      <div class="d-flex align-items-center justify-content-between mb-3">
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" id="rememberSwitch" v-model="remember">
          <label class="form-check-label" for="rememberSwitch">Remember me</label>
        </div>
        <a href="#" class="small text-decoration-none">Forgot password?</a>
      </div>

      <!-- Botón login: usa color primario del tema -->
      <button @click="login" class="btn btn-primary btn-sm w-100 py-2 rounded-3 fw-semibold">
        Log In <i class="bi bi-box-arrow-in-right ms-1"></i>
      </button>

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
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const email = ref(''); const password = ref(''); const remember = ref(false)

const login = () => {
  localStorage.setItem('demo_token', 'ok')
  router.push('/')
}

</script>

<style scoped>
/* En theme.css ya definimos radios/sombras; esto es opcional */
</style>