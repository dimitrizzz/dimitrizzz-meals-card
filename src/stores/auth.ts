/**
 * Authentication Store
 * 
 * Manages user authentication state, tokens, and permissions.
 * Persists authentication data to localStorage.
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// =============================================================================
// TYPES
// =============================================================================

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  username: string
  role: string
  permissions: string[]
  afm?: string
  adt?: string
  mobile?: string
}

export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  tokenExpiry: number | null
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
  refreshToken: string
  expiresIn: number
}

// =============================================================================
// STORE
// =============================================================================

export const useAuthStore = defineStore('auth', () => {
  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------

  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)
  const tokenExpiry = ref<number | null>(null)

  // ---------------------------------------------------------------------------
  // GETTERS
  // ---------------------------------------------------------------------------

  const isAuthenticated = computed(() => {
    if (!token.value || !tokenExpiry.value) return false
    return Date.now() < tokenExpiry.value
  })

  const userFullName = computed(() => {
    if (!user.value) return ''
    return `${user.value.firstName} ${user.value.lastName}`
  })

  const hasPermission = computed(() => {
    return (permission: string): boolean => {
      if (!user.value || !user.value.permissions) return false
      return user.value.permissions.includes(permission)
    }
  })

  const hasRole = computed(() => {
    return (role: string): boolean => {
      if (!user.value) return false
      return user.value.role === role
    }
  })

  const isAdmin = computed(() => {
    return user.value?.role === 'admin'
  })

  // ---------------------------------------------------------------------------
  // ACTIONS
  // ---------------------------------------------------------------------------

  /**
   * Login with credentials
   */
  async function login(credentials: LoginCredentials): Promise<void> {
    try {
      // TODO: Replace with actual API call
      // const response = await authApi.login(credentials)
      
      // Mock response for now
      const response: LoginResponse = {
        user: {
          id: '1',
          firstName: 'Δημήτρης',
          lastName: 'Χωρεμιώτης',
          email: credentials.username,
          username: credentials.username,
          role: 'admin',
          permissions: ['read', 'write', 'delete', 'manage_users'],
          afm: '123456789',
          mobile: '6900000000',
        },
        token: 'mock-jwt-token',
        refreshToken: 'mock-refresh-token',
        expiresIn: 3600, // 1 hour
      }

      setAuth(response)
      persistAuth()
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }

  /**
   * Logout and clear auth data
   */
  async function logout(): Promise<void> {
    try {
      // TODO: Call API to invalidate token
      // await authApi.logout()
      
      clearAuth()
      clearPersistedAuth()
    } catch (error) {
      console.error('Logout failed:', error)
      // Clear auth anyway on error
      clearAuth()
      clearPersistedAuth()
    }
  }

  /**
   * Refresh the authentication token
   */
  async function refresh(): Promise<void> {
    if (!refreshToken.value) {
      throw new Error('No refresh token available')
    }

    try {
      // TODO: Replace with actual API call
      // const response = await authApi.refreshToken(refreshToken.value)
      
      // Mock response
      const response: LoginResponse = {
        user: user.value!,
        token: 'new-mock-jwt-token',
        refreshToken: 'new-mock-refresh-token',
        expiresIn: 3600,
      }

      setAuth(response)
      persistAuth()
    } catch (error) {
      console.error('Token refresh failed:', error)
      clearAuth()
      clearPersistedAuth()
      throw error
    }
  }

  /**
   * Check and restore authentication from localStorage
   */
  function checkAuth(): void {
    const storedAuth = localStorage.getItem('auth')
    if (!storedAuth) return

    try {
      const authData: AuthState = JSON.parse(storedAuth)
      
      // Check if token is still valid
      if (authData.tokenExpiry && Date.now() < authData.tokenExpiry) {
        user.value = authData.user
        token.value = authData.token
        refreshToken.value = authData.refreshToken
        tokenExpiry.value = authData.tokenExpiry
      } else {
        // Token expired, clear it
        clearPersistedAuth()
      }
    } catch (error) {
      console.error('Failed to restore auth:', error)
      clearPersistedAuth()
    }
  }

  /**
   * Update user profile
   */
  function updateUser(updates: Partial<User>): void {
    if (!user.value) return
    user.value = { ...user.value, ...updates }
    persistAuth()
  }

  // ---------------------------------------------------------------------------
  // HELPER FUNCTIONS
  // ---------------------------------------------------------------------------

  /**
   * Set authentication data from login response
   */
  function setAuth(response: LoginResponse): void {
    user.value = response.user
    token.value = response.token
    refreshToken.value = response.refreshToken
    tokenExpiry.value = Date.now() + response.expiresIn * 1000
  }

  /**
   * Clear all authentication data
   */
  function clearAuth(): void {
    user.value = null
    token.value = null
    refreshToken.value = null
    tokenExpiry.value = null
  }

  /**
   * Persist auth data to localStorage
   */
  function persistAuth(): void {
    const authData: AuthState = {
      user: user.value,
      token: token.value,
      refreshToken: refreshToken.value,
      tokenExpiry: tokenExpiry.value,
    }
    localStorage.setItem('auth', JSON.stringify(authData))
  }

  /**
   * Clear persisted auth data
   */
  function clearPersistedAuth(): void {
    localStorage.removeItem('auth')
  }

  // ---------------------------------------------------------------------------
  // RETURN
  // ---------------------------------------------------------------------------

  return {
    // State
    user,
    token,
    refreshToken,
    tokenExpiry,

    // Getters
    isAuthenticated,
    userFullName,
    hasPermission,
    hasRole,
    isAdmin,

    // Actions
    login,
    logout,
    refresh,
    checkAuth,
    updateUser,
  }
})
