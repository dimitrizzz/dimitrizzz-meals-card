<template>
  <div class="relative w-full">
    <span
        v-if="$slots.iconLeft"
        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
    >
      <slot name="iconLeft" />
    </span>

    <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :inputmode="inputmode"
        @input="onInput"
        class="
        block w-full rounded-lg border border-gray-300 bg-white
        text-sm text-gray-900 placeholder-gray-400 shadow-sm
        focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none
        transition
      "
        :class="[
        $slots.iconLeft ? 'pl-9' : 'pl-3',
        $slots.iconRight ? 'pr-9' : 'pr-3',
        size === 'sm' ? 'h-8 py-1' : size === 'lg' ? 'h-11 py-2.5' : 'h-10 py-2',
      ]"
    />

    <span
        v-if="$slots.iconRight"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3"
    >
      <slot name="iconRight" />
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: 'md',
  },
  autocomplete: {
    type: String,
    default: 'off',
  },
  inputmode: {
    type: String,
    default: undefined,
  },
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>
