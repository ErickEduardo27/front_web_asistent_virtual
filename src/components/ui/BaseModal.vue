<template>
  <Dialog :open="open" @close="$emit('update:open', false)" class="base-modal">
    <div class="modal-overlay" aria-hidden="true" />
    
    <div class="modal-container">
      <DialogPanel :class="['modal-panel', `modal-${size}`]">
        <div class="modal-header">
          <DialogTitle v-if="title" class="modal-title">
            {{ title }}
          </DialogTitle>
          
          <button
            v-if="closable"
            @click="$emit('update:open', false)"
            class="modal-close-btn"
          >
            <X :size="20" />
          </button>
        </div>
        
        <div class="modal-body">
          <slot />
        </div>
        
        <div v-if="$slots.footer" class="modal-footer">
          <slot name="footer" />
        </div>
      </DialogPanel>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { X } from 'lucide-vue-next'

interface Props {
  open: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  closable: true
})

defineEmits<{
  'update:open': [value: boolean]
}>()

</script>

<style scoped>
.base-modal {
  position: relative;
  z-index: 99999;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 99998;
}

.modal-container {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 99999;
}

.modal-panel {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-height: 90vh;
  overflow: auto;
  padding: 1.5rem;
  width: 100%;
  position: relative;
  z-index: 100000;
}

.modal-sm { max-width: 384px; }
.modal-md { max-width: 448px; }
.modal-lg { max-width: 512px; }
.modal-xl { max-width: 576px; }

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.modal-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}

.modal-close-btn {
  border-radius: 0.375rem;
  padding: 0.375rem;
  color: #9ca3af;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.modal-close-btn:hover {
  color: #4b5563;
  background-color: #f3f4f6;
}

.modal-body {
  margin-bottom: 1.5rem;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>