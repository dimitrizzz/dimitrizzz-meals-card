/**
 * Store Index
 * 
 * Barrel export for all Pinia stores.
 * Import stores from this file for consistency.
 * 
 * @example
 * import { useAuthStore, useUIStore, useBeneficiaryStore } from '@/stores'
 */

export { useAuthStore } from './auth'
export { useUIStore } from './ui'
export { useUIStore as useUiStore } from './ui'  // Alias for consistency
export { useDataStore } from './data'
export { useBeneficiaryStore } from './beneficiary'
export { useTopupStore } from './topup'

// Re-export types
export type { User, AuthState, LoginCredentials, LoginResponse } from './auth'
export type { NotificationType, Notification, Modal } from './ui'
export type { CacheEntry, CacheOptions } from './data'
