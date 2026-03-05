import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Beneficiary } from '@/types/models'

const STORAGE_KEY = 'meal-card-beneficiaries'

export const useBeneficiaryStore = defineStore('beneficiary', () => {
  // State
  const beneficiaries = ref<Beneficiary[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Load from localStorage on init
  function loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        beneficiaries.value = JSON.parse(stored)
      }
    } catch (err) {
      console.error('Failed to load beneficiaries from storage:', err)
    }
  }

  // Save to localStorage whenever beneficiaries change
  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(beneficiaries.value))
    } catch (err) {
      console.error('Failed to save beneficiaries to storage:', err)
    }
  }

  // Watch for changes and persist
  watch(beneficiaries, () => {
    saveToStorage()
  }, { deep: true })

  // Load initial data
  loadFromStorage()

  // Computed
  const activeBeneficiaries = computed(() =>
    beneficiaries.value.filter(b => b.status === 'active')
  )

  const inactiveBeneficiaries = computed(() =>
    beneficiaries.value.filter(b => b.status === 'inactive')
  )

  const withoutCard = computed(() =>
    beneficiaries.value.filter(b => !b.cardNumber)
  )

  // Actions
  async function fetchBeneficiaries() {
    loading.value = true
    error.value = null

    try {
      // Simulate API call - replace with actual API call later
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // For now, keep existing static data
      // beneficiaries.value = await api.getBeneficiaries()
      
      return beneficiaries.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch beneficiaries'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createBeneficiary(data: Partial<Beneficiary>) {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))

      const newBeneficiary: Beneficiary = {
        id: `BEN-${Date.now()}`,
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        phone: data.phone || '',
        mobile: data.mobile,
        afm: data.afm || '',
        adt: data.adt,
        dateOfBirth: data.dateOfBirth,
        status: data.status || 'pending',
        cardNumber: data.cardNumber,
        balance: data.balance || 0,
        monthlyAllowance: data.monthlyAllowance || 0,
        companyId: data.companyId || 'DEMO-COMPANY',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      // Add to local state
      beneficiaries.value.unshift(newBeneficiary)

      return newBeneficiary
    } catch (err: any) {
      error.value = err.message || 'Failed to create beneficiary'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createBeneficiaries(data: Array<Partial<Beneficiary>>) {
    loading.value = true
    error.value = null

    try {
      // Simulate bulk API call
      await new Promise(resolve => setTimeout(resolve, 1200))

      const newBeneficiaries: Beneficiary[] = data.map((item, index) => ({
        id: `BEN-${Date.now()}-${index}`,
        firstName: item.firstName || '',
        lastName: item.lastName || '',
        email: item.email || '',
        phone: item.phone || '',
        mobile: item.mobile,
        afm: item.afm || '',
        adt: item.adt,
        dateOfBirth: item.dateOfBirth,
        status: item.status || 'pending',
        cardNumber: item.cardNumber,
        balance: item.balance || 0,
        monthlyAllowance: item.monthlyAllowance || 0,
        companyId: item.companyId || 'DEMO-COMPANY',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }))

      // Add to local state
      beneficiaries.value = [...newBeneficiaries, ...beneficiaries.value]

      return newBeneficiaries
    } catch (err: any) {
      error.value = err.message || 'Failed to create beneficiaries'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateBeneficiary(id: string, data: Partial<Beneficiary>) {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = beneficiaries.value.findIndex(b => b.id === id)
      if (index === -1) {
        throw new Error('Beneficiary not found')
      }

      beneficiaries.value[index] = {
        ...beneficiaries.value[index],
        ...data,
      }

      return beneficiaries.value[index]
    } catch (err: any) {
      error.value = err.message || 'Failed to update beneficiary'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteBeneficiary(id: string) {
    loading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = beneficiaries.value.findIndex(b => b.id === id)
      if (index === -1) {
        throw new Error('Beneficiary not found')
      }

      beneficiaries.value.splice(index, 1)
    } catch (err: any) {
      error.value = err.message || 'Failed to delete beneficiary'
      throw err
    } finally {
      loading.value = false
    }
  }

  function getBeneficiaryById(id: string): Beneficiary | undefined {
    return beneficiaries.value.find(b => b.id === id)
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    beneficiaries,
    loading,
    error,
    // Computed
    activeBeneficiaries,
    inactiveBeneficiaries,
    withoutCard,
    // Actions
    fetchBeneficiaries,
    createBeneficiary,
    createBeneficiaries,
    updateBeneficiary,
    deleteBeneficiary,
    getBeneficiaryById,
    clearError,
  }
})
