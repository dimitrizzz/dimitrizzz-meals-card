/**
 * Data Store
 * 
 * Manages cached application data with invalidation logic.
 * Provides a centralized place for data fetching and caching.
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// =============================================================================
// TYPES
// =============================================================================

export interface CacheEntry<T> {
  data: T
  timestamp: number
  expiresAt: number
}

export interface CacheOptions {
  /** Cache duration in milliseconds (default: 5 minutes) */
  ttl?: number
  /** Force refresh even if cache is valid */
  forceRefresh?: boolean
}

// =============================================================================
// CONSTANTS
// =============================================================================

const DEFAULT_CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// =============================================================================
// STORE
// =============================================================================

export const useDataStore = defineStore('data', () => {
  // ---------------------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------------------

  const cache = ref<Map<string, CacheEntry<any>>>(new Map())
  const loading = ref<Set<string>>(new Set())

  // ---------------------------------------------------------------------------
  // GETTERS
  // ---------------------------------------------------------------------------

  /**
   * Check if a cache entry is valid
   */
  const isCacheValid = computed(() => {
    return (key: string): boolean => {
      const entry = cache.value.get(key)
      if (!entry) return false
      return Date.now() < entry.expiresAt
    }
  })

  /**
   * Check if data is currently being loaded
   */
  const isLoading = computed(() => {
    return (key: string): boolean => {
      return loading.value.has(key)
    }
  })

  /**
   * Get cached data if valid
   */
  const getCached = computed(() => {
    return <T>(key: string): T | null => {
      if (!isCacheValid.value(key)) return null
      const entry = cache.value.get(key)
      return entry ? entry.data : null
    }
  })

  // ---------------------------------------------------------------------------
  // ACTIONS
  // ---------------------------------------------------------------------------

  /**
   * Fetch data with caching logic
   */
  async function fetchData<T>(
    key: string,
    fetcher: () => Promise<T>,
    options?: CacheOptions
  ): Promise<T> {
    const ttl = options?.ttl ?? DEFAULT_CACHE_TTL
    const forceRefresh = options?.forceRefresh ?? false

    // Return cached data if valid and not forcing refresh
    if (!forceRefresh && isCacheValid.value(key)) {
      return getCached.value<T>(key)!
    }

    // Check if already loading
    if (loading.value.has(key)) {
      // Wait for existing request to complete
      return waitForLoad<T>(key)
    }

    // Mark as loading
    loading.value.add(key)

    try {
      const data = await fetcher()

      // Cache the result
      setCached(key, data, ttl)

      return data
    } catch (error) {
      console.error(`Failed to fetch data for key: ${key}`, error)
      throw error
    } finally {
      loading.value.delete(key)
    }
  }

  /**
   * Set cached data
   */
  function setCached<T>(key: string, data: T, ttl: number = DEFAULT_CACHE_TTL): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
    }
    cache.value.set(key, entry)
  }

  /**
   * Invalidate a cache entry
   */
  function invalidate(key: string): void {
    cache.value.delete(key)
  }

  /**
   * Invalidate multiple cache entries by pattern
   */
  function invalidatePattern(pattern: string | RegExp): void {
    const regex = typeof pattern === 'string' ? new RegExp(pattern) : pattern
    const keysToDelete: string[] = []

    cache.value.forEach((_, key) => {
      if (regex.test(key)) {
        keysToDelete.push(key)
      }
    })

    keysToDelete.forEach((key) => cache.value.delete(key))
  }

  /**
   * Clear all cached data
   */
  function clearCache(): void {
    cache.value.clear()
  }

  /**
   * Wait for an ongoing load to complete
   */
  async function waitForLoad<T>(key: string, timeout = 30000): Promise<T> {
    const startTime = Date.now()

    return new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        // Check if loading is complete
        if (!loading.value.has(key)) {
          clearInterval(interval)

          const cached = getCached.value<T>(key)
          if (cached !== null) {
            resolve(cached)
          } else {
            reject(new Error(`Data not available after loading: ${key}`))
          }
        }

        // Timeout check
        if (Date.now() - startTime > timeout) {
          clearInterval(interval)
          reject(new Error(`Timeout waiting for data: ${key}`))
        }
      }, 100)
    })
  }

  /**
   * Get cache statistics
   */
  function getCacheStats() {
    const now = Date.now()
    const entries: Array<[string, CacheEntry<any>]> = []
    cache.value.forEach((entry, key) => {
      entries.push([key, entry])
    })

    return {
      totalEntries: entries.length,
      validEntries: entries.filter(([_, entry]) => now < entry.expiresAt).length,
      expiredEntries: entries.filter(([_, entry]) => now >= entry.expiresAt).length,
      loadingKeys: Array.from(loading.value),
      cacheKeys: Array.from(cache.value.keys()),
    }
  }

  /**
   * Clean up expired cache entries
   */
  function cleanupExpired(): void {
    const now = Date.now()
    const keysToDelete: string[] = []

    cache.value.forEach((entry, key) => {
      if (now >= entry.expiresAt) {
        keysToDelete.push(key)
      }
    })

    keysToDelete.forEach((key) => cache.value.delete(key))
  }

  // ---------------------------------------------------------------------------
  // RETURN
  // ---------------------------------------------------------------------------

  return {
    // State
    cache,
    loading,

    // Getters
    isCacheValid,
    isLoading,
    getCached,

    // Actions
    fetchData,
    setCached,
    invalidate,
    invalidatePattern,
    clearCache,
    getCacheStats,
    cleanupExpired,
  }
})
