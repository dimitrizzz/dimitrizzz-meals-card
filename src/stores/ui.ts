/**
 * UI Store
 * 
 * Manages global UI state including loading indicators, notifications,
 * modals, and sidebar state.
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// =============================================================================
// TYPES
// =============================================================================

export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface Notification {
  id: string
  type: NotificationType
  message: string
  title?: string
  duration?: number
  timestamp: number
}

export interface Modal {
  id: string
  component: string
  props?: Record<string, any>
  onClose?: () => void
}

// =============================================================================
// STORE
// =============================================================================

export const useUIStore = defineStore('ui', () => {
  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------

  const loading = ref(false)
  const loadingMessage = ref<string | null>(null)
  const sidebarCollapsed = ref(false)
  const notifications = ref<Notification[]>([])
  const activeModal = ref<Modal | null>(null)

  // Loading counters for different operations
  const loadingCounters = ref<Map<string, number>>(new Map())

  // ---------------------------------------------------------------------------
  // GETTERS
  // ---------------------------------------------------------------------------

  const isLoading = computed(() => loading.value || loadingCounters.value.size > 0)

  const hasNotifications = computed(() => notifications.value.length > 0)

  const isModalOpen = computed(() => activeModal.value !== null)

  // ---------------------------------------------------------------------------
  // ACTIONS - LOADING
  // ---------------------------------------------------------------------------

  /**
   * Set global loading state
   */
  function setLoading(state: boolean, message?: string): void {
    loading.value = state
    loadingMessage.value = message || null
  }

  /**
   * Start a specific loading operation
   */
  function startLoading(key: string): void {
    const current = loadingCounters.value.get(key) || 0
    loadingCounters.value.set(key, current + 1)
  }

  /**
   * Stop a specific loading operation
   */
  function stopLoading(key: string): void {
    const current = loadingCounters.value.get(key) || 0
    if (current <= 1) {
      loadingCounters.value.delete(key)
    } else {
      loadingCounters.value.set(key, current - 1)
    }
  }

  /**
   * Check if a specific operation is loading
   */
  function isLoadingKey(key: string): boolean {
    return (loadingCounters.value.get(key) || 0) > 0
  }

  /**
   * Clear all loading states
   */
  function clearAllLoading(): void {
    loading.value = false
    loadingMessage.value = null
    loadingCounters.value.clear()
  }

  // ---------------------------------------------------------------------------
  // ACTIONS - NOTIFICATIONS
  // ---------------------------------------------------------------------------

  /**
   * Show a notification
   */
  function showNotification(
    message: string,
    type: NotificationType = 'info',
    options?: { title?: string; duration?: number }
  ): string {
    const notification: Notification = {
      id: `notif-${Date.now()}-${Math.random()}`,
      type,
      message,
      title: options?.title,
      duration: options?.duration ?? 5000,
      timestamp: Date.now(),
    }

    notifications.value.push(notification)

    // Auto-remove after duration
    if (notification.duration > 0) {
      setTimeout(() => {
        removeNotification(notification.id)
      }, notification.duration)
    }

    return notification.id
  }

  /**
   * Show success notification
   */
  function showSuccess(message: string, title?: string): string {
    return showNotification(message, 'success', { title })
  }

  /**
   * Show error notification
   */
  function showError(message: string, title?: string): string {
    return showNotification(message, 'error', { title, duration: 10000 })
  }

  /**
   * Show warning notification
   */
  function showWarning(message: string, title?: string): string {
    return showNotification(message, 'warning', { title })
  }

  /**
   * Show info notification
   */
  function showInfo(message: string, title?: string): string {
    return showNotification(message, 'info', { title })
  }

  /**
   * Remove a notification by ID
   */
  function removeNotification(id: string): void {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  /**
   * Clear all notifications
   */
  function clearNotifications(): void {
    notifications.value = []
  }

  // ---------------------------------------------------------------------------
  // ACTIONS - MODALS
  // ---------------------------------------------------------------------------

  /**
   * Open a modal
   */
  function openModal(
    component: string,
    props?: Record<string, any>,
    onClose?: () => void
  ): void {
    activeModal.value = {
      id: `modal-${Date.now()}`,
      component,
      props,
      onClose,
    }
  }

  /**
   * Close the active modal
   */
  function closeModal(): void {
    if (activeModal.value?.onClose) {
      activeModal.value.onClose()
    }
    activeModal.value = null
  }

  // ---------------------------------------------------------------------------
  // ACTIONS - SIDEBAR
  // ---------------------------------------------------------------------------

  /**
   * Toggle sidebar collapsed state
   */
  function toggleSidebar(): void {
    sidebarCollapsed.value = !sidebarCollapsed.value
    persistSidebarState()
  }

  /**
   * Set sidebar collapsed state
   */
  function setSidebarCollapsed(collapsed: boolean): void {
    sidebarCollapsed.value = collapsed
    persistSidebarState()
  }

  /**
   * Restore sidebar state from localStorage
   */
  function restoreSidebarState(): void {
    const stored = localStorage.getItem('sidebar-collapsed')
    if (stored !== null) {
      sidebarCollapsed.value = stored === '1' || stored === 'true'
    }
  }

  /**
   * Persist sidebar state to localStorage
   */
  function persistSidebarState(): void {
    localStorage.setItem('sidebar-collapsed', sidebarCollapsed.value ? '1' : '0')
  }

  // ---------------------------------------------------------------------------
  // RETURN
  // ---------------------------------------------------------------------------

  return {
    // State
    loading,
    loadingMessage,
    sidebarCollapsed,
    notifications,
    activeModal,

    // Getters
    isLoading,
    hasNotifications,
    isModalOpen,

    // Loading actions
    setLoading,
    startLoading,
    stopLoading,
    isLoadingKey,
    clearAllLoading,

    // Notification actions
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    removeNotification,
    clearNotifications,

    // Modal actions
    openModal,
    closeModal,

    // Sidebar actions
    toggleSidebar,
    setSidebarCollapsed,
    restoreSidebarState,
  }
})
