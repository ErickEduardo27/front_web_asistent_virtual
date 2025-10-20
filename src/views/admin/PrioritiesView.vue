<template>
  <div class="priorities-wrap">
    <header class="header">
      <h2>Gestión de Prioridades</h2>
      <button class="btn solid" @click="showCreateModal = true">
        <svg class="i" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Nueva Prioridad
      </button>
    </header>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Orden</th>
              <th>Nombre</th>
              <th>Código</th>
              <th>Color</th>
              <th>Estado</th>
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="priority in priorities" :key="priority.id">
              <td class="mono">{{ priority.order }}</td>
              <td>
                <div class="cell-priority">
                  <span class="color-dot" :style="{ backgroundColor: priority.color }"></span>
                  {{ priority.name }}
                </div>
              </td>
              <td class="mono">{{ priority.code }}</td>
              <td>
                <span class="color-preview" :style="{ backgroundColor: priority.color }">
                  {{ priority.color }}
                </span>
              </td>
              <td>
                <span class="pill" :class="{ active: priority.is_active, inactive: !priority.is_active }">
                  {{ priority.is_active ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="actions">
                <button class="icon" title="Editar" @click="editPriority(priority)">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 20h4l10-10-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    <path d="M14 6l4 4" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
                <button class="icon danger" title="Eliminar" @click="deletePriority(priority)">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal para crear/editar prioridad -->
    <div v-if="showCreateModal || showEditModal" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>{{ showCreateModal ? 'Nueva Prioridad' : 'Editar Prioridad' }}</h3>
          <button class="icon" @click="closeModal">
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <form @submit.prevent="savePriority" class="modal-form">
          <div class="form-group">
            <label>Nombre *</label>
            <input v-model="form.name" type="text" required />
          </div>

          <div class="form-group">
            <label>Código *</label>
            <input v-model="form.code" type="text" required />
          </div>

          <div class="form-group">
            <label>Orden *</label>
            <input v-model.number="form.order" type="number" required min="0" />
          </div>

          <div class="form-group">
            <label>Color *</label>
            <div class="color-input">
              <input v-model="form.color" type="color" required />
              <input v-model="form.color" type="text" placeholder="#000000" />
            </div>
          </div>

          <div class="form-group">
            <label>
              <input v-model="form.is_active" type="checkbox" />
              Activo
            </label>
          </div>

          <div class="modal-actions">
            <button type="button" class="btn ghost" @click="closeModal">
              Cancelar
            </button>
            <button type="submit" class="btn solid" :disabled="loading">
              {{ loading ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { priorityService } from '@/services'
import type { Priority, CreatePriorityRequest } from '@/types/tickets'

// Estado
const priorities = ref<Priority[]>([])
const loading = ref(false)
const showCreateModal = ref(false)
const showEditModal = ref(false)
const editingPriority = ref<Priority | null>(null)

// Formulario
const form = reactive<CreatePriorityRequest>({
  name: '',
  code: '',
  order: 0,
  color: '#000000',
  is_active: true
})

// Cargar prioridades
const loadPriorities = async () => {
  try {
    const response = await priorityService.getAll()
    priorities.value = response.results
  } catch (error) {
    console.error('Error cargando prioridades:', error)
  }
}

// Editar prioridad
const editPriority = (priority: Priority) => {
  editingPriority.value = priority
  form.name = priority.name
  form.code = priority.code
  form.order = priority.order
  form.color = priority.color
  form.is_active = priority.is_active
  showEditModal.value = true
}

// Eliminar prioridad
const deletePriority = async (priority: Priority) => {
  if (!confirm(`¿Estás seguro de eliminar la prioridad "${priority.name}"?`)) {
    return
  }

  try {
    await priorityService.delete(priority.id)
    await loadPriorities()
  } catch (error) {
    console.error('Error eliminando prioridad:', error)
    alert('Error al eliminar la prioridad')
  }
}

// Guardar prioridad
const savePriority = async () => {
  loading.value = true
  try {
    if (showEditModal.value && editingPriority.value) {
      await priorityService.update(editingPriority.value.id, form)
    } else {
      await priorityService.create(form)
    }
    
    await loadPriorities()
    closeModal()
  } catch (error) {
    console.error('Error guardando prioridad:', error)
    alert('Error al guardar la prioridad')
  } finally {
    loading.value = false
  }
}

// Cerrar modal
const closeModal = () => {
  showCreateModal.value = false
  showEditModal.value = false
  editingPriority.value = null
  form.name = ''
  form.code = ''
  form.order = 0
  form.color = '#000000'
  form.is_active = true
}

// Cargar datos al montar
onMounted(() => {
  loadPriorities()
})
</script>

<style scoped>
.priorities-wrap {
  padding: 16px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.header h2 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  padding: 8px 16px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #374151;
  text-decoration: none;
}

.btn.solid {
  background: #22c55e;
  color: #fff;
  border-color: #22c55e;
}

.btn .i {
  width: 18px;
  height: 18px;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
}

.table-wrap {
  overflow: auto;
}

table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

thead th {
  background: #f9fbfd;
  color: #6b7280;
  font-weight: 700;
  font-size: 13px;
  text-align: left;
  padding: 14px 16px;
  border-bottom: 1px solid #e5e7eb;
}

tbody td {
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  font-size: 14px;
  color: #111827;
}

.mono {
  font-variant-numeric: tabular-nums;
  color: #374151;
}

.cell-priority {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid #e5e7eb;
}

.color-preview {
  padding: 4px 8px;
  border-radius: 4px;
  color: white;
  font-size: 12px;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
}

.pill.active {
  background: #eefdf4;
  color: #16a34a;
}

.pill.inactive {
  background: #f4f6fb;
  color: #6b7280;
}

.actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.icon {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}

.icon:hover {
  background: #f8fafc;
}

.icon.danger {
  color: #ef4444;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}

.modal-form {
  padding: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #374151;
  font-size: 14px;
  margin-bottom: 8px;
}

.form-group input[type="text"],
.form-group input[type="number"] {
  width: 100%;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}

.form-group input[type="text"]:focus,
.form-group input[type="number"]:focus {
  outline: none;
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

.color-input {
  display: flex;
  gap: 8px;
  align-items: center;
}

.color-input input[type="color"] {
  width: 50px;
  height: 40px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
}

.color-input input[type="text"] {
  flex: 1;
}

.form-group input[type="checkbox"] {
  margin-right: 8px;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}
</style>
