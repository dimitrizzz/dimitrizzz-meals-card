<template>
  <div class="rounded-xl border border-gray-200 bg-white mb-4">
    <div class="w-full overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead v-if="!$slots.thead" class="bg-gray-50">
        <tr>
          <th
              v-for="col in columns"
              :key="col.key"
              class="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b border-gray-200"
              :class="col.thClass"
          >
            {{ col.label }}
          </th>
        </tr>
        </thead>

        <thead v-else>
        <slot name="thead" />
        </thead>

        <tbody v-if="items.length">
        <tr
            v-for="(item, index) in pagedItems"
            :key="getRowKey(item, (currentPage - 1) * pageSize + index)"
            class="border-b border-gray-200 even:bg-gray-50"
        >
          <slot name="row" :item="item" :index="(currentPage - 1) * pageSize + index" />
        </tr>
        </tbody>

        <tbody v-else>
        <tr>
          <td
              class="px-4 py-6 text-center text-sm text-gray-500"
              :colspan="columns.length || 1"
          >
            <slot name="empty">
              {{ emptyMessage }}
            </slot>
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <div
        v-if="showPagination && items.length"
        class="flex items-center justify-between px-4 py-3 border-t border-gray-100 text-xs text-gray-600"
    >
      <button
          type="button"
          class="px-2 py-1 rounded-md border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          @click="goToPrev"
          :disabled="currentPage <= 1"
      >
        Προηγούμενη
      </button>

      <div class="flex items-center gap-2">
        <span>
          Σελίδα <span class="font-semibold">{{ currentPage }}</span> από
          <span class="font-semibold">{{ totalPages }}</span>
        </span>
        <span class="hidden sm:inline-block text-gray-400">
          (Σύνολο εγγραφών: {{ items.length }})
        </span>
      </div>

      <button
          type="button"
          class="px-2 py-1 rounded-md border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          @click="goToNext"
          :disabled="currentPage >= totalPages"
      >
        Επόμενη
      </button>
    </div>
  </div>
</template>


<script setup lang="ts">
import { computed, watch } from 'vue'

type Column = {
  key: string
  label: string
  thClass?: string
}

const props = withDefaults(
    defineProps<{
      columns: Column[]
      items: any[]
      rowKey?: string | ((item: any, index: number) => string | number)
      emptyMessage?: string
      page?: number
      pageSize?: number
      showPagination?: boolean
    }>(),
    {
      emptyMessage: 'Δεν βρέθηκαν αποτελέσματα',
      page: 1,
      pageSize: 10,
      showPagination: true
    }
)

const emit = defineEmits<{
  'update:page': [number]
}>()

const currentPage = computed({
  get: () => props.page,
  set: (val: number) => {
    const safe = Math.max(1, val || 1)
    emit('update:page', safe)
  }
})

const totalPages = computed(() =>
    props.items.length === 0
        ? 1
        : Math.max(1, Math.ceil(props.items.length / props.pageSize))
)

const pagedItems = computed(() => {
  if (!props.showPagination) return props.items
  const start = (currentPage.value - 1) * props.pageSize
  const end = start + props.pageSize
  return props.items.slice(start, end)
})

watch(
    () => props.items.length,
    () => {
      if (currentPage.value > totalPages.value) {
        currentPage.value = totalPages.value
      }
    }
)

function getRowKey(item: any, index: number) {
  if (typeof props.rowKey === 'function') {
    return props.rowKey(item, index)
  }
  if (typeof props.rowKey === 'string' && item && props.rowKey in item) {
    return item[props.rowKey]
  }
  return index
}

function goToPrev() {
  if (currentPage.value > 1) currentPage.value = currentPage.value - 1
}

function goToNext() {
  if (currentPage.value < totalPages.value) currentPage.value = currentPage.value + 1
}
</script>
