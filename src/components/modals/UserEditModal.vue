<template>
  <div v-if="open" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <h3>Editar Usuario</h3>
        <button class="icon" @click="handleClose" :disabled="isLoading">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="modal-form">
        <div class="form-grid">
        <!-- Username -->
          <div class="form-group">
            <label>Username <span style="color: #ef4444;">*</span></label>
            <input
              v-model="formData.username"
              type="text"
              required
              :disabled="isLoading"
              placeholder="Ingrese el username"
            />
            <span v-if="errors.username" class="error-text">{{ errors.username }}</span>
        </div>

        <!-- Nombre -->
          <div class="form-group">
            <label>Nombre <span style="color: #ef4444;">*</span></label>
            <input
              v-model="formData.nombre"
              type="text"
              required
              :disabled="isLoading"
              placeholder="Ingrese el nombre completo"
            />
            <span v-if="errors.nombre" class="error-text">{{ errors.nombre }}</span>
        </div>

        <!-- Email -->
          <div class="form-group full-width">
            <label>Email <span style="color: #ef4444;">*</span></label>
            <input
              v-model="formData.email"
              type="email"
              required
              :disabled="isLoading"
              placeholder="usuario@ejemplo.com"
            />
            <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
        </div>

          <!-- Perfil -->
          <div class="form-group full-width">
            <label>Perfil <span style="color: #ef4444;">*</span></label>
            <select
              v-model="selectedPerfil"
              required
              :disabled="isLoading"
            >
              <option value="">Seleccionar perfil</option>
              <option v-for="perfil in perfiles" :key="perfil.id" :value="perfil.id">
                {{ perfil.nombre }}
              </option>
            </select>
            <span v-if="errors.perfil" class="error-text">{{ errors.perfil }}</span>
        </div>

        <!-- Estado -->
          <div class="form-group full-width">
            <label class="checkbox-label">
              <input
                v-model="formData.estado"
                type="checkbox"
                :disabled="isLoading"
              />
              <span>Usuario activo</span>
            </label>
            </div>
        </div>

        <!-- Error general -->
        <div v-if="errors.general" class="alert-error">
          {{ errors.general }}
        </div>

        <!-- Success message -->
        <div v-if="successMessage" class="alert-success">
          {{ successMessage }}
        </div>

        <div class="modal-actions">
          <button type="button" class="btn ghost" @click="handleClose" :disabled="isLoading">
          Cancelar
        </button>
          <button type="submit" class="btn solid" :disabled="isLoading">
            <span v-if="isLoading">Actualizando...</span>
            <span v-else>Actualizar Usuario</span>
        </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import usuarioService, { type Usuario } from '@/services/usuario'
import perfilService, { type Perfil } from '@/services/perfil'
import { toRaw } from 'vue'

interface Props {
  open: boolean
  user: Usuario | null
}

interface Emits {
  (e: 'update:open', value: boolean): void
  (e: 'updated', user: any): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isLoading = ref(false)
const successMessage = ref('')
const perfiles = ref<Perfil[]>([])
const selectedPerfil = ref<number | ''>('')

const formData = reactive({
  username: '',
  nombre: '',
  email: '',
  estado: true
})

const errors = reactive<Record<string, string>>({
  username: '',
  nombre: '',
  email: '',
  perfil: '',
  general: ''
})

// Cargar perfiles al montar el componente
onMounted(async () => {
  try {
    perfiles.value = await perfilService.getActive()
    console.log(toRaw(perfiles.value), 'perfiles')
  } catch (error) {
    console.error('Error cargando perfiles:', error)
  }
})

watch(() => props.open, (newValue) => {
  if (newValue && props.user) {
    loadUserData()
    loadPerfiles()
  }
})

const loadUserData = () => {
  if (props.user) {
    formData.username = props.user.username || ''
    formData.nombre = props.user.nombre || ''
    formData.email = props.user.email || ''
    formData.estado = props.user.estado || true
    selectedPerfil.value = props.user.perfiles?.[0]?.id || ''
    Object.keys(errors).forEach(key => {
      errors[key] = ''
    })
    successMessage.value = ''
  }
}

const loadPerfiles = async () => {
  try {
    perfiles.value = await perfilService.getActive()
  } catch (error) {
    console.error('Error cargando perfiles:', error)
  }
}

const validateForm = (): boolean => {
  let isValid = true

  // Reset errors
  Object.keys(errors).forEach(key => {
    errors[key] = ''
  })

  if (!formData.username) {
    errors.username = 'El username es requerido'
    isValid = false
  }

  if (!formData.nombre) {
    errors.nombre = 'El nombre es requerido'
    isValid = false
  }

  if (!formData.email) {
    errors.email = 'El email es requerido'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'El email no es válido'
    isValid = false
  }

  if (!selectedPerfil.value) {
    errors.perfil = 'Debe seleccionar un perfil'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  if (!props.user) return

  isLoading.value = true
  errors.general = ''
  successMessage.value = ''

  try {
    // Actualizar usuario
    const updatedUser = await usuarioService.update(props.user.id.toString(), {
      username: formData.username,
      nombre: formData.nombre,
      email: formData.email,
      estado: formData.estado
    })

    // Asignar perfil al usuario
    if (selectedPerfil.value && selectedPerfil.value !== props.user.perfiles?.[0]?.id) {
      await perfilService.assignToUser({
        usuario: props.user.id,
        perfil: selectedPerfil.value as number
      })
    }

    successMessage.value = 'Usuario actualizado exitosamente'

    // Emit updated event
    emit('updated', updatedUser)

    // Close modal after a brief delay
    setTimeout(() => {
      handleClose()
    }, 1500)
  } catch (error: any) {
    console.error('Error updating user:', error)

    // Handle validation errors from backend
    if (error.response?.data) {
      const backendErrors = error.response.data

      if (typeof backendErrors === 'object') {
        // Map backend field errors to form errors
        Object.keys(backendErrors).forEach(key => {
          if (key in errors) {
            errors[key] = Array.isArray(backendErrors[key])
              ? backendErrors[key][0]
              : backendErrors[key]
          }
        })

        // If no specific field errors, show general error
        if (!Object.keys(backendErrors).some(key => key in errors)) {
          errors.general = 'Error al actualizar el usuario. Por favor, verifique los datos.'
        }
      } else {
        errors.general = backendErrors.toString()
      }
    } else {
      errors.general = 'Error al actualizar el usuario. Por favor, intente nuevamente.'
    }
  } finally {
    isLoading.value = false
  }
}

const handleClose = () => {
  if (!isLoading.value) {
    emit('update:open', false)
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  z-index: 99999;
  padding: 20px;
  overflow-y: auto;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  margin: auto;
  overflow-y: auto;
  min-height: fit-content;
  height: fit-content;
  display: block !important;
  position: relative;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

.modal-header .icon {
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

.modal-header .icon:hover {
  background: #f8fafc;
}

.modal-header .icon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal-form {
  padding: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 13px;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 8px 10px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 13px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

.form-group input:disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
}

.error-text {
  color: #ef4444;
  font-size: 12px;
  margin-top: 2px;
}

.help-text {
  color: #6b7280;
  font-size: 12px;
  margin-top: 2px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #374151;
  font-size: 13px;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.alert-error {
  padding: 12px;
  background: #fee2e2;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  color: #991b1b;
  font-size: 13px;
  margin-bottom: 16px;
}

.alert-success {
  padding: 12px;
  background: #d1fae5;
  border: 1px solid #86efac;
  border-radius: 6px;
  color: #065f46;
  font-size: 13px;
  margin-bottom: 16px;
}

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  padding: 8px 14px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s;
}

.btn.ghost {
  background: #fff;
  color: #374151;
}

.btn.ghost:hover {
  background: #f9fafb;
}

.btn.solid {
  background: #22c55e;
  color: #fff;
  border-color: #22c55e;
}

.btn.solid:hover {
  background: #16a34a;
  border-color: #16a34a;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-group.full-width {
    grid-column: 1;
  }

  .modal {
    margin: 10px;
    max-height: calc(100vh - 20px);
  }
}
</style>
