<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Componente #{{ $route.params.id }}</h1>
          <button class="btn btn-primary">
            <i class="bi bi-gear me-2"></i>
            Configurar
          </button>
        </div>
        
        <div class="card">
          <div class="card-body text-center py-5">
            <i class="bi bi-puzzle display-1 text-muted mb-3"></i>
            <h4>Componente Dinámico</h4>
            <p class="text-muted mb-4">
              Este es un componente dinámico con ID: <strong>{{ $route.params.id }}</strong>
            </p>
            <p class="text-muted">
              Aquí puedes implementar la lógica específica para este componente basado en su ID.
            </p>
            <button class="btn btn-outline-primary">
              <i class="bi bi-arrow-left me-2"></i>
              Volver al Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

// Component logic here
</script>

<style scoped>
.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
