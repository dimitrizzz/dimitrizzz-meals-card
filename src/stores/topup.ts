import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = 'meal-card-topups'

export interface TopupRecord {
  id: string
  name: string
  afm: string
  datetime: string
  amount: number
  status: 'success' | 'failed'
  groupKey: string // format: YYYY-MM
}

export const useTopupStore = defineStore('topup', () => {
  // State
  const topups = ref<TopupRecord[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Load from localStorage on init
  function loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        topups.value = JSON.parse(stored)
      }
    } catch (err) {
      console.error('Failed to load topups from storage:', err)
    }
  }

  // Save to localStorage whenever topups change
  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topups.value))
    } catch (err) {
      console.error('Failed to save topups to storage:', err)
    }
  }

  // Watch for changes and persist
  watch(topups, () => {
    saveToStorage()
  }, { deep: true })

  // Load initial data
  loadFromStorage()

  // Actions
  async function createTopup(data: { name: string; afm: string; amount: number }) {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      const now = new Date()
      const groupKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

      const newTopup: TopupRecord = {
        id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: data.name,
        afm: data.afm,
        datetime: now.toISOString(),
        amount: data.amount,
        status: 'success',
        groupKey
      }

      topups.value.unshift(newTopup)
      return newTopup
    } catch (err: any) {
      error.value = err.message || 'Failed to create topup'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createBulkTopups(data: Array<{ name: string; afm: string; amount: number }>) {
    loading.value = true
    error.value = null

    try {
      // Simulate bulk API call
      await new Promise(resolve => setTimeout(resolve, 800))

      const now = new Date()
      const groupKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

      const newTopups: TopupRecord[] = data.map((item, index) => ({
        id: `TXN-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
        name: item.name,
        afm: item.afm,
        datetime: now.toISOString(),
        amount: item.amount,
        status: 'success',
        groupKey
      }))

      topups.value = [...newTopups, ...topups.value]
      return newTopups
    } catch (err: any) {
      error.value = err.message || 'Failed to create bulk topups'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    topups,
    loading,
    error,
    // Actions
    createTopup,
    createBulkTopups,
    clearError
  }
})
