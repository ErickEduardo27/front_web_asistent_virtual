<template>
  <Dialog :open="open" @close="$emit('update:open', false)" class="relative z-50">
    <div class="fixed inset-0 bg-black/25" aria-hidden="true" />
    
    <div class="fixed inset-0 flex items-center justify-center p-4">
      <DialogPanel :class="modalClasses">
        <div class="flex items-center justify-between mb-4">
          <DialogTitle v-if="title" class="text-lg font-semibold text-neutral-900">
            {{ title }}
          </DialogTitle>
          
          <button
            v-if="closable"
            @click="$emit('update:open', false)"
            class="rounded-md p-1.5 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
          >
            <X :size="20" />
          </button>
        </div>
        
        <div class="mb-6">
          <slot />
        </div>
        
        <div v-if="$slots.footer" class="flex justify-end space-x-2">
          <slot name="footer" />
        </div>
      </DialogPanel>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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

const modalClasses = computed(() => {
  const baseClasses = 'bg-white rounded-lg shadow-xl max-h-[90vh] overflow-auto'
  
  const sizeClasses = {
    sm: 'w-full max-w-sm',
    md: 'w-full max-w-md',
    lg: 'w-full max-w-lg',
    xl: 'w-full max-w-xl'
  }
  
  return [baseClasses, sizeClasses[props.size], 'p-6'].join(' ')
})
</script>