<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  rounded: {
    type: Boolean,
    default: true,
  }
})

const variantClasses: Record<string, string> = {
  primary: 'bg-indigo-100 text-indigo-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger:  'bg-red-100 text-red-700',
  neutral: 'bg-gray-100 text-gray-700',
}

const sizeClasses: Record<string, string> = {
  sm: 'text-[10px] px-2 py-[2px]',
  md: 'text-[11px] px-2.5 py-[3px]',
  lg: 'text-[13px] px-3 py-[4px]',
}

const badgeClasses = computed(() => `
  inline-flex items-center font-semibold whitespace-nowrap select-none
  ${variantClasses[props.variant]}
  ${sizeClasses[props.size]}
  ${props.rounded ? 'rounded-full' : 'rounded-md'}
`)
</script>
