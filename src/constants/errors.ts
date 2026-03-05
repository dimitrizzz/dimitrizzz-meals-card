/**
 * Error Constants
 * 
 * Error codes, messages, and error handling configurations.
 */

// =============================================================================
// ERROR CODES
// =============================================================================

export const ERROR_CODES = {
  // General
  UNKNOWN: 'UNKNOWN_ERROR',
  NETWORK: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT_ERROR',
  CANCELLED: 'CANCELLED_ERROR',

  // Authentication
  AUTH_REQUIRED: 'AUTH_REQUIRED',
  AUTH_INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  AUTH_TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  AUTH_TOKEN_INVALID: 'TOKEN_INVALID',
  AUTH_UNAUTHORIZED: 'UNAUTHORIZED',
  AUTH_FORBIDDEN: 'FORBIDDEN',

  // Validation
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  INVALID_INPUT: 'INVALID_INPUT',
  MISSING_REQUIRED_FIELD: 'MISSING_REQUIRED_FIELD',

  // File Upload
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  FILE_TOO_SMALL: 'FILE_TOO_SMALL',
  INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
  INVALID_FILE_FORMAT: 'INVALID_FILE_FORMAT',
  FILE_UPLOAD_FAILED: 'FILE_UPLOAD_FAILED',
  FILE_CORRUPTED: 'FILE_CORRUPTED',

  // Data
  NOT_FOUND: 'NOT_FOUND',
  ALREADY_EXISTS: 'ALREADY_EXISTS',
  DUPLICATE_ENTRY: 'DUPLICATE_ENTRY',
  DATA_CONFLICT: 'DATA_CONFLICT',

  // Business Logic
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  CARD_BLOCKED: 'CARD_BLOCKED',
  CARD_EXPIRED: 'CARD_EXPIRED',
  LIMIT_EXCEEDED: 'LIMIT_EXCEEDED',
  OPERATION_NOT_ALLOWED: 'OPERATION_NOT_ALLOWED',

  // Server
  SERVER_ERROR: 'SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  MAINTENANCE_MODE: 'MAINTENANCE_MODE',
} as const

// =============================================================================
// ERROR MESSAGES (Greek)
// =============================================================================

export const ERROR_MESSAGES: Record<string, string> = {
  // General
  [ERROR_CODES.UNKNOWN]: 'Προέκυψε ένα μη αναμενόμενο σφάλμα',
  [ERROR_CODES.NETWORK]: 'Σφάλμα δικτύου. Ελέγξτε τη σύνδεσή σας',
  [ERROR_CODES.TIMEOUT]: 'Η αίτηση έλαβε χρονικό όριο. Δοκιμάστε ξανά',
  [ERROR_CODES.CANCELLED]: 'Η λειτουργία ακυρώθηκε',

  // Authentication
  [ERROR_CODES.AUTH_REQUIRED]: 'Απαιτείται σύνδεση',
  [ERROR_CODES.AUTH_INVALID_CREDENTIALS]: 'Λάθος όνομα χρήστη ή κωδικός',
  [ERROR_CODES.AUTH_TOKEN_EXPIRED]: 'Η συνεδρία σας έχει λήξει. Παρακαλώ συνδεθείτε ξανά',
  [ERROR_CODES.AUTH_TOKEN_INVALID]: 'Μη έγκυρο token πιστοποίησης',
  [ERROR_CODES.AUTH_UNAUTHORIZED]: 'Δεν έχετε δικαίωμα πρόσβασης',
  [ERROR_CODES.AUTH_FORBIDDEN]: 'Απαγορευμένη πρόσβαση',

  // Validation
  [ERROR_CODES.VALIDATION_FAILED]: 'Η επικύρωση απέτυχε',
  [ERROR_CODES.INVALID_INPUT]: 'Μη έγκυρα δεδομένα εισόδου',
  [ERROR_CODES.MISSING_REQUIRED_FIELD]: 'Λείπουν υποχρεωτικά πεδία',

  // File Upload
  [ERROR_CODES.FILE_TOO_LARGE]: 'Το αρχείο είναι πολύ μεγάλο',
  [ERROR_CODES.FILE_TOO_SMALL]: 'Το αρχείο είναι πολύ μικρό',
  [ERROR_CODES.INVALID_FILE_TYPE]: 'Μη έγκυρος τύπος αρχείου',
  [ERROR_CODES.INVALID_FILE_FORMAT]: 'Μη έγκυρη μορφή αρχείου',
  [ERROR_CODES.FILE_UPLOAD_FAILED]: 'Η μεταφόρτωση απέτυχε',
  [ERROR_CODES.FILE_CORRUPTED]: 'Το αρχείο είναι κατεστραμμένο',

  // Data
  [ERROR_CODES.NOT_FOUND]: 'Δεν βρέθηκε',
  [ERROR_CODES.ALREADY_EXISTS]: 'Υπάρχει ήδη',
  [ERROR_CODES.DUPLICATE_ENTRY]: 'Διπλότυπη εγγραφή',
  [ERROR_CODES.DATA_CONFLICT]: 'Σύγκρουση δεδομένων',

  // Business Logic
  [ERROR_CODES.INSUFFICIENT_BALANCE]: 'Ανεπαρκές υπόλοιπο',
  [ERROR_CODES.CARD_BLOCKED]: 'Η κάρτα είναι μπλοκαρισμένη',
  [ERROR_CODES.CARD_EXPIRED]: 'Η κάρτα έχει λήξει',
  [ERROR_CODES.LIMIT_EXCEEDED]: 'Υπέρβαση ορίου',
  [ERROR_CODES.OPERATION_NOT_ALLOWED]: 'Η λειτουργία δεν επιτρέπεται',

  // Server
  [ERROR_CODES.SERVER_ERROR]: 'Σφάλμα διακομιστή. Δοκιμάστε ξανά αργότερα',
  [ERROR_CODES.SERVICE_UNAVAILABLE]: 'Η υπηρεσία δεν είναι διαθέσιμη',
  [ERROR_CODES.MAINTENANCE_MODE]: 'Η εφαρμογή βρίσκεται σε συντήρηση',
}

// =============================================================================
// HTTP STATUS TO ERROR CODE MAPPING
// =============================================================================

export const HTTP_STATUS_TO_ERROR_CODE: Record<number, string> = {
  400: ERROR_CODES.INVALID_INPUT,
  401: ERROR_CODES.AUTH_UNAUTHORIZED,
  403: ERROR_CODES.AUTH_FORBIDDEN,
  404: ERROR_CODES.NOT_FOUND,
  409: ERROR_CODES.DATA_CONFLICT,
  422: ERROR_CODES.VALIDATION_FAILED,
  500: ERROR_CODES.SERVER_ERROR,
  503: ERROR_CODES.SERVICE_UNAVAILABLE,
}

// =============================================================================
// ERROR SEVERITY LEVELS
// =============================================================================

export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

// =============================================================================
// ERROR CATEGORIES
// =============================================================================

export enum ErrorCategory {
  NETWORK = 'network',
  AUTH = 'auth',
  VALIDATION = 'validation',
  BUSINESS = 'business',
  SYSTEM = 'system',
  USER = 'user',
}

// =============================================================================
// RETRY CONFIGURATION
// =============================================================================

export const RETRY_CONFIG = {
  /** Error codes that should trigger a retry */
  RETRYABLE_ERRORS: [
    ERROR_CODES.NETWORK,
    ERROR_CODES.TIMEOUT,
    ERROR_CODES.SERVER_ERROR,
    ERROR_CODES.SERVICE_UNAVAILABLE,
  ],

  /** Maximum number of retry attempts */
  MAX_RETRIES: 3,

  /** Base delay between retries (exponential backoff) */
  BASE_DELAY: 1000,

  /** Maximum delay between retries */
  MAX_DELAY: 10000,
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get user-friendly error message
 */
export function getErrorMessage(code: string): string {
  return ERROR_MESSAGES[code] || ERROR_MESSAGES[ERROR_CODES.UNKNOWN]
}

/**
 * Check if error is retryable
 */
export function isRetryableError(code: string): boolean {
  return (RETRY_CONFIG.RETRYABLE_ERRORS as readonly string[]).includes(code)
}

/**
 * Calculate retry delay with exponential backoff
 */
export function calculateRetryDelay(attempt: number): number {
  const delay = RETRY_CONFIG.BASE_DELAY * Math.pow(2, attempt - 1)
  return Math.min(delay, RETRY_CONFIG.MAX_DELAY)
}

/**
 * Categorize error by code
 */
export function categorizeError(code: string): ErrorCategory {
  if (code.startsWith('AUTH_')) return ErrorCategory.AUTH
  if (code.startsWith('VALIDATION_') || code === ERROR_CODES.INVALID_INPUT) {
    return ErrorCategory.VALIDATION
  }
  if (code === ERROR_CODES.NETWORK || code === ERROR_CODES.TIMEOUT) {
    return ErrorCategory.NETWORK
  }
  if (
    code === ERROR_CODES.INSUFFICIENT_BALANCE ||
    code === ERROR_CODES.CARD_BLOCKED ||
    code === ERROR_CODES.LIMIT_EXCEEDED
  ) {
    return ErrorCategory.BUSINESS
  }
  if (code === ERROR_CODES.SERVER_ERROR || code === ERROR_CODES.SERVICE_UNAVAILABLE) {
    return ErrorCategory.SYSTEM
  }
  return ErrorCategory.USER
}

/**
 * Determine error severity
 */
export function getErrorSeverity(code: string): ErrorSeverity {
  const criticalErrors: string[] = [
    ERROR_CODES.AUTH_TOKEN_EXPIRED,
    ERROR_CODES.SERVER_ERROR,
    ERROR_CODES.SERVICE_UNAVAILABLE,
  ]

  const highErrors: string[] = [
    ERROR_CODES.AUTH_UNAUTHORIZED,
    ERROR_CODES.AUTH_FORBIDDEN,
    ERROR_CODES.DATA_CONFLICT,
  ]

  const mediumErrors: string[] = [
    ERROR_CODES.VALIDATION_FAILED,
    ERROR_CODES.FILE_UPLOAD_FAILED,
    ERROR_CODES.NOT_FOUND,
  ]

  if (criticalErrors.includes(code)) return ErrorSeverity.CRITICAL
  if (highErrors.includes(code)) return ErrorSeverity.HIGH
  if (mediumErrors.includes(code)) return ErrorSeverity.MEDIUM
  return ErrorSeverity.LOW
}
