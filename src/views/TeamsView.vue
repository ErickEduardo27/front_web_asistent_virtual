<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Equipos y Horarios</h1>
          <button class="btn btn-primary">
            <i class="bi bi-plus-circle me-2"></i>
            Nuevo Equipo
          </button>
        </div>
        
        <div class="row">
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Equipos de Trabajo</h6>
              </div>
              <div class="card-body">
                <div class="list-group list-group-flush">
                  <div class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 class="mb-1">Equipo Desarrollo</h6>
                        <small class="text-muted">5 miembros</small>
                      </div>
                      <span class="badge bg-primary">Activo</span>
                    </div>
                    <div class="mt-2">
                      <div class="d-flex align-items-center mb-1">
                        <i class="bi bi-clock me-2"></i>
                        <small>Lun - Vie: 9:00 AM - 6:00 PM</small>
                      </div>
                      <div class="d-flex align-items-center">
                        <i class="bi bi-calendar me-2"></i>
                        <small>Zona horaria: GMT-5</small>
                      </div>
                    </div>
                  </div>
                  <div class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 class="mb-1">Equipo Soporte</h6>
                        <small class="text-muted">3 miembros</small>
                      </div>
                      <span class="badge bg-success">24/7</span>
                    </div>
                    <div class="mt-2">
                      <div class="d-flex align-items-center mb-1">
                        <i class="bi bi-clock me-2"></i>
                        <small>24 horas, 7 días</small>
                      </div>
                      <div class="d-flex align-items-center">
                        <i class="bi bi-calendar me-2"></i>
                        <small>Zona horaria: GMT-5</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Horarios de Trabajo</h6>
              </div>
              <div class="card-body">
                <div class="table-responsive">
                  <table class="table table-sm">
                    <thead>
                      <tr>
                        <th>Día</th>
                        <th>Horario</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Lunes</td>
                        <td>9:00 AM - 6:00 PM</td>
                        <td><span class="badge bg-success">Activo</span></td>
                      </tr>
                      <tr>
                        <td>Martes</td>
                        <td>9:00 AM - 6:00 PM</td>
                        <td><span class="badge bg-success">Activo</span></td>
                      </tr>
                      <tr>
                        <td>Miércoles</td>
                        <td>9:00 AM - 6:00 PM</td>
                        <td><span class="badge bg-success">Activo</span></td>
                      </tr>
                      <tr>
                        <td>Jueves</td>
                        <td>9:00 AM - 6:00 PM</td>
                        <td><span class="badge bg-success">Activo</span></td>
                      </tr>
                      <tr>
                        <td>Viernes</td>
                        <td>9:00 AM - 6:00 PM</td>
                        <td><span class="badge bg-success">Activo</span></td>
                      </tr>
                      <tr>
                        <td>Sábado</td>
                        <td>-</td>
                        <td><span class="badge bg-secondary">Inactivo</span></td>
                      </tr>
                      <tr>
                        <td>Domingo</td>
                        <td>-</td>
                        <td><span class="badge bg-secondary">Inactivo</span></td>
                      </tr>
                    </tbody>
                  </table>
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
.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
