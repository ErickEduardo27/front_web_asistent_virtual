<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="block text-sm font-medium text-neutral-700">
      {{ label }}
      <span v-if="required" class="text-error-500">*</span>
    </label>
    
    <div class="relative">
      <component
        v-if="prefixIcon"
        :is="prefixIcon"
        class="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
        :size="16"
      />
      
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="inputClasses"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      />
      
      <component
        v-if="suffixIcon"
        :is="suffixIcon"
        class="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
        :size="16"
      />
    </div>
    
    <p v-if="error" class="text-sm text-error-600">
      {{ error }}
    </p>
    
    <p v-else-if="hint" class="text-sm text-neutral-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InputSize, InputVariant } from '@/types'

interface Props {
  id?: string
  label?: string
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  size?: InputSize
  variant?: InputVariant
  disabled?: boolean
  required?: boolean
  error?: string
  hint?: string
  prefixIcon?: any
  suffixIcon?: any
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  size: 'md',
  variant: 'default',
  disabled: false,
  required: false
})

defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const inputClasses = computed(() => {
  const baseClasses = 'block w-full rounded-md border-0 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-inset transition-colors disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500'
  
  const sizeClasses = {
    sm: 'px-2.5 py-1.5 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg'
  }
  
  const variantClasses = {
    default: 'ring-neutral-300 placeholder:text-neutral-400 focus:ring-primary-600',
    error: 'ring-error-300 placeholder:text-neutral-400 focus:ring-error-600 text-error-900',
    success: 'ring-success-300 placeholder:text-neutral-400 focus:ring-success-600 text-success-900'
  }
  
  const paddingClass = props.prefixIcon ? 'pl-10' : props.suffixIcon ? 'pr-10' : ''
  
  return [
    baseClasses,
    sizeClasses[props.size],
    variantClasses[props.variant],
    paddingClass
  ].join(' ')
})
</script>