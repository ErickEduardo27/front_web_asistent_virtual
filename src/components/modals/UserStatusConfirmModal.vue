<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <h3>{{ isActivating ? 'Activar Usuario' : 'Desactivar Usuario' }}</h3>
        <button class="icon-close" @click="handleCancel" :disabled="isLoading">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <div class="modal-body">
        <div class="icon-wrapper">
          <svg v-if="isActivating" viewBox="0 0 24 24" class="icon-check">
            <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" class="icon-delete">
            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>

        <p class="message">
          {{ isActivating 
            ? `¿Estás seguro de que quieres activar a ${userName}?` 
            : `¿Estás seguro de que quieres desactivar a ${userName}?` 
          }}
        </p>
        <p class="warning" v-if="!isActivating">
          Este usuario no podrá acceder al sistema una vez desactivado.
        </p>
      </div>

      <div class="modal-footer">
        <button class="btn ghost" @click="handleCancel" :disabled="isLoading">
          Cancelar
        </button>
        <button class="btn solid" :class="{danger: !isActivating}" @click="handleConfirm" :disabled="isLoading">
          <span v-if="isLoading">
            {{ isActivating ? 'Activando...' : 'Desactivando...' }}
          </span>
          <span v-else>
            {{ isActivating ? 'Activar' : 'Desactivar' }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  isOpen: boolean
  userName: string
  isActivating: boolean
  isLoading?: boolean
}

interface Emits {
  (e: 'confirm'): void
  (e: 'cancel'): void
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false
})
const emit = defineEmits<Emits>()

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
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
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  padding: 20px;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  position: relative;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

.icon-close {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
  padding: 0;
}

.icon-close:hover {
  background: #f8fafc;
}

.icon-close:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal-body {
  padding: 40px 20px;
  text-align: center;
}

.icon-wrapper {
  margin-bottom: 20px;
}

.icon-check,
.icon-delete {
  width: 60px;
  height: 60px;
  margin: 0 auto;
}

.icon-check {
  color: #16a34a;
}

.icon-delete {
  color: #e11d48;
}

.message {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 12px 0;
  line-height: 1.5;
}

.warning {
  font-size: 13px;
  color: #6b7280;
  margin: 12px 0 0 0;
  line-height: 1.4;
}

.modal-footer {
  display: flex;
  gap: 10px;
  padding: 20px;
  border-top: 1px solid #e5e7eb;
}

.btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 6px;
  padding: 10px 14px;
  font-weight: 600;
  font-size: 14px;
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

.btn.solid.danger {
  background: #e11d48;
  border-color: #e11d48;
}

.btn.solid.danger:hover {
  background: #be185d;
  border-color: #be185d;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  .modal {
    margin: 10px;
  }

  .modal-body {
    padding: 30px 15px;
  }

  .message {
    font-size: 14px;
  }
}
</style>
