/**
 * API Constants
 * 
 * Configuration for API endpoints, base URLs, and request settings.
 */

// =============================================================================
// BASE CONFIGURATION
// =============================================================================

/** API base URL from environment or default to localhost */
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

/** API version prefix */
export const API_VERSION = '/api/v1'

/** Full API URL */
export const API_URL = `${API_BASE_URL}${API_VERSION}`

/** Request timeout in milliseconds */
export const API_TIMEOUT = 15_000

/** Maximum retry attempts for failed requests */
export const API_MAX_RETRIES = 3

/** Retry delay in milliseconds */
export const API_RETRY_DELAY = 1000

// =============================================================================
// ENDPOINTS
// =============================================================================

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },

  // Users
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    CHANGE_PASSWORD: '/users/password',
  },

  // Beneficiaries
  BENEFICIARIES: {
    BASE: '/beneficiaries',
    BY_ID: (id: string) => `/beneficiaries/${id}`,
    UPLOAD: '/beneficiaries/upload',
    EXPORT: '/beneficiaries/export',
    BULK_UPDATE: '/beneficiaries/bulk-update',
    BULK_DELETE: '/beneficiaries/bulk-delete',
  },

  // Cards
  CARDS: {
    BASE: '/cards',
    BY_ID: (id: string) => `/cards/${id}`,
    ORDER: '/cards/order',
    STATUS: '/cards/status',
    TOPUPS: '/cards/topups',
    BLOCK: (id: string) => `/cards/${id}/block`,
    UNBLOCK: (id: string) => `/cards/${id}/unblock`,
  },

  // Topups
  TOPUPS: {
    BASE: '/topups',
    BY_ID: (id: string) => `/topups/${id}`,
    HISTORY: '/topups/history',
    PROCESS: '/topups/process',
    EXPORT: '/topups/export',
  },

  // History
  HISTORY: {
    BASE: '/history',
    TRANSACTIONS: '/history/transactions',
    ACTIVITIES: '/history/activities',
    EXPORT: '/history/export',
  },

  // Company
  COMPANY: {
    BASE: '/company',
    PROFILE: '/company/profile',
    BALANCE: '/company/balance',
    STATISTICS: '/company/statistics',
  },
} as const

// =============================================================================
// HTTP METHODS
// =============================================================================

export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const

// =============================================================================
// STATUS CODES
// =============================================================================

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const

// =============================================================================
// HEADERS
// =============================================================================

export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
} as const

// =============================================================================
// CACHE SETTINGS
// =============================================================================

export const CACHE_TTL = {
  /** 5 minutes */
  SHORT: 5 * 60 * 1000,
  /** 15 minutes */
  MEDIUM: 15 * 60 * 1000,
  /** 1 hour */
  LONG: 60 * 60 * 1000,
  /** 24 hours */
  DAY: 24 * 60 * 60 * 1000,
} as const
