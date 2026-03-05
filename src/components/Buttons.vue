<template>
  <component
      :is="to ? RouterLink : 'button'"
      :to="to"
      :type="to ? undefined : type"
      :class="[
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition cursor-pointer',
      'focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-200',
      'disabled:opacity-60 disabled:cursor-not-allowed',
      sizeClasses[size],
      variantClasses[variant],
      block ? 'w-full' : '',
      noShadow ? '' : 'shadow-sm',
    ]"
      v-bind="$attrs"
  >
    <span class="inline-flex items-center gap-2">
      <slot name="icon-left" />
      <slot />
      <slot name="icon-right" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'

const props = withDefaults(
    defineProps<{
      variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
      size?: 'xs' | 'sm' | 'md' | 'lg'
      block?: boolean
      noShadow?: boolean
      type?: 'button' | 'submit' | 'reset'
      to?: RouteLocationRaw | null
    }>(),
    {
      variant: 'primary',
      size: 'md',
      block: false,
      noShadow: false,
      type: 'button',
      to: null,
    }
)

const sizeClasses: Record<string, string> = {
  xs: 'text-xs px-2 py-1',
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-5 py-2.5',
}

const variantClasses: Record<string, string> = {
  primary:
      'bg-[#2563eb] text-white border border-[#2563eb] hover:brightness-110',
  secondary:
      'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
  ghost:
      'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
  danger:
      'bg-red-600 text-white border border-red-600 hover:brightness-110',
  link:
      'bg-transparent border border-transparent text-sky-700 hover:underline shadow-none',
}
</script>
