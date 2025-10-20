<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h1 class="h3 mb-0">Gestión de Perfiles</h1>
          <button class="btn btn-primary">
            <i class="bi bi-plus-circle me-2"></i>
            Nuevo Perfil
          </button>
        </div>
        
        <div class="row">
          <div class="col-md-8">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Perfiles del Sistema</h6>
              </div>
              <div class="card-body">
                <div class="list-group list-group-flush">
                  <div class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 class="mb-1">Administrador</h6>
                        <p class="mb-1 text-muted">Acceso completo al sistema</p>
                        <small class="text-muted">7 componentes asignados</small>
                      </div>
                      <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-outline-primary">
                          <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 class="mb-1">Usuario</h6>
                        <p class="mb-1 text-muted">Acceso básico al sistema</p>
                        <small class="text-muted">3 componentes asignados</small>
                      </div>
                      <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-outline-primary">
                          <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 class="mb-1">Soporte</h6>
                        <p class="mb-1 text-muted">Acceso a tickets y chat</p>
                        <small class="text-muted">4 componentes asignados</small>
                      </div>
                      <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-outline-primary">
                          <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card">
              <div class="card-header">
                <h6 class="mb-0">Componentes Disponibles</h6>
              </div>
              <div class="card-body">
                <div class="list-group list-group-flush">
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <i class="bi bi-house-door me-2"></i>
                      Dashboard
                    </div>
                    <span class="badge bg-primary">7 perfiles</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <i class="bi bi-inbox me-2"></i>
                      Bandejas de tickets
                    </div>
                    <span class="badge bg-success">5 perfiles</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <i class="bi bi-chat-dots me-2"></i>
                      Chat
                    </div>
                    <span class="badge bg-info">4 perfiles</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <i class="bi bi-people me-2"></i>
                      Colas/Grupos
                    </div>
                    <span class="badge bg-warning">3 perfiles</span>
                  </div>
                  <div class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <i class="bi bi-person-gear me-2"></i>
                      Usuarios
                    </div>
                    <span class="badge bg-danger">2 perfiles</span>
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

<!-- <style scoped>
.card {
  border-radius: 0.75rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
</style>
 -->


 <style scoped>
/* ====== Tokens estilo Rizz ====== */
.wrapper {
  --bg: #f7f9fb;
  --card: #ffffff;
  --line: #e5e7eb;
  --txt: #111827;
  --muted: #6b7280;
  --brand: #22c55e;        /* verde principal */
  --brand-600: #16a34a;    /* hover */
  --soft: #f9fbfd;         /* header suave */
}

/* Contenedor general */
.container-fluid {
  composes: wrapper;
  background: var(--bg);
  min-height: 100vh;
  padding: 16px;
  color: var(--txt);
}

/* Título + botón principal */
.h3 { font-weight: 700; letter-spacing: .2px; }
.btn { border-radius: 10px; font-weight: 600; }
.btn i { font-size: 16px; }

.btn-primary {
  background: var(--brand);
  border-color: var(--brand);
}
.btn-primary:hover { background: var(--brand-600); border-color: var(--brand-600); }

.btn-outline-primary {
  color: var(--brand);
  border-color: var(--brand);
  background: #fff;
}
.btn-outline-primary:hover {
  color: #fff; background: var(--brand); border-color: var(--brand);
}

.btn-outline-danger { color: #ef4444; border-color: #ef4444; }
.btn-outline-danger:hover { color:#fff; background:#ef4444; border-color:#ef4444; }

/* Tarjetas */
.card {
  border-radius: 12px;
  border: 1px solid var(--line);
  box-shadow: 0 2px 10px rgba(2, 8, 20, .04);
  overflow: hidden;
  background: var(--card);
}
.card-header {
  background: var(--soft);
  border-bottom: 1px solid var(--line);
  padding: 14px 16px;
}
.card-header h6 { margin: 0; font-weight: 700; color: var(--txt); }

/* Listas (perfiles y componentes) */
.list-group-flush .list-group-item {
  border-color: var(--line);
  padding: 16px;
}
.list-group-item:hover { background: #f6f9fc; }

.list-group-item h6 { font-weight: 700; margin-bottom: 2px; }
.text-muted, small.text-muted { color: var(--muted) !important; }

/* Badges “píldora” estilo Rizz */
.badge {
  border-radius: 999px;
  padding: 6px 10px;
  font-weight: 700;
  font-size: 12px;
  border: 1px solid transparent;
}

/* Paletas suaves para bg-* de Bootstrap */
.badge.bg-primary { background: #e9f2ff; color: #2563eb; border-color: #dbe7ff; }
.badge.bg-success { background: #eefdf4; color: #16a34a; border-color: #d1fae5; }
.badge.bg-info    { background: #ecfeff; color: #0891b2; border-color: #cffafe; }
.badge.bg-warning { background: #fff7ed; color: #d97706; border-color: #ffedd5; }
.badge.bg-danger  { background: #fef2f2; color: #ef4444; border-color: #fee2e2; }

/* Botoneras pequeñas (acciones) */
.btn-group.btn-group-sm .btn {
  border-radius: 8px;
  padding: 6px 10px;
}

/* Íconos de la lista de componentes */
.list-group-item i {
  font-size: 16px;
  color: #64748b;
}

/* Utilidades de separación */
.gap-2 > * + * { margin-left: .5rem; }

/* Responsivo delicado */
@media (max-width: 991px) {
  .card { border-radius: 10px; }
  .list-group-item { padding: 14px; }
}
</style>