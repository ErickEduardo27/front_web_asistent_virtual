<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Colas y Grupos</h1>
          <button class="btn btn-primary">
            <i class="bi bi-plus-circle me-2"></i>
            Nueva Cola
          </button>
        </div>
        
        <div class="row">
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Colas de Tickets</h6>
              </div>
              <div class="card-body">
                <div class="list-group list-group-flush">
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 class="mb-1">Soporte Técnico</h6>
                      <small class="text-muted">Tickets de soporte técnico</small>
                    </div>
                    <span class="badge bg-primary">15</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 class="mb-1">Ventas</h6>
                      <small class="text-muted">Consultas de ventas</small>
                    </div>
                    <span class="badge bg-success">8</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 class="mb-1">Facturación</h6>
                      <small class="text-muted">Problemas de facturación</small>
                    </div>
                    <span class="badge bg-warning">3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Grupos de Trabajo</h6>
              </div>
              <div class="card-body">
                <div class="list-group list-group-flush">
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 class="mb-1">Equipo Desarrollo</h6>
                      <small class="text-muted">5 miembros activos</small>
                    </div>
                    <div class="avatar-group">
                      <div class="avatar-sm bg-primary rounded-circle d-inline-flex align-items-center justify-content-center me-1">
                        <i class="bi bi-person text-white"></i>
                      </div>
                      <div class="avatar-sm bg-success rounded-circle d-inline-flex align-items-center justify-content-center me-1">
                        <i class="bi bi-person text-white"></i>
                      </div>
                      <div class="avatar-sm bg-warning rounded-circle d-inline-flex align-items-center justify-content-center">
                        <i class="bi bi-person text-white"></i>
                      </div>
                    </div>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 class="mb-1">Equipo Soporte</h6>
                      <small class="text-muted">3 miembros activos</small>
                    </div>
                    <div class="avatar-group">
                      <div class="avatar-sm bg-info rounded-circle d-inline-flex align-items-center justify-content-center me-1">
                        <i class="bi bi-person text-white"></i>
                      </div>
                      <div class="avatar-sm bg-danger rounded-circle d-inline-flex align-items-center justify-content-center">
                        <i class="bi bi-person text-white"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Component logic here
</script>

<style scoped>
.avatar-sm {
  width: 32px;
  height: 32px;
}

.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
