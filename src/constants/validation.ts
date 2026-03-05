/**
 * Validation Constants
 * 
 * Regex patterns, rules, and validation configurations.
 */

// =============================================================================
// REGEX PATTERNS
// =============================================================================

export const VALIDATION_PATTERNS = {
  /** Greek Tax ID (AFM) - 9 digits */
  AFM: /^\d{9}$/,

  /** Greek ID Card (ADT) - 2 letters + 6 digits */
  ADT: /^[ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψω]{2}\d{6}$/,

  /** Email RFC 5322 compliant */
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

  /** Greek mobile phone - 10 digits starting with 69 */
  PHONE_MOBILE: /^69\d{8}$/,

  /** Greek landline - 10 digits */
  PHONE_LANDLINE: /^2\d{9}$/,

  /** Any Greek phone */
  PHONE: /^(69\d{8}|2\d{9})$/,

  /** Password: 8+ chars, 1 uppercase, 1 lowercase, 1 number */
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,

  /** Username: 3-20 alphanumeric and underscore */
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,

  /** Greek postal code - 5 digits */
  POSTAL_CODE: /^\d{5}$/,

  /** IBAN */
  IBAN: /^[A-Z]{2}\d{2}[A-Z0-9]+$/,

  /** Card number - 16 digits */
  CARD_NUMBER: /^\d{16}$/,

  /** Only Greek characters and spaces */
  GREEK_ONLY: /^[Α-Ωα-ωάέήίόύώΆΈΉΊΌΎΏ\s]+$/,

  /** Only Latin characters and spaces */
  LATIN_ONLY: /^[A-Za-z\s]+$/,

  /** Alphanumeric */
  ALPHANUMERIC: /^[A-Za-z0-9]+$/,

  /** Numbers only */
  NUMERIC: /^\d+$/,

  /** Decimal number (Greek format with comma) */
  DECIMAL_GR: /^\d+(,\d{1,2})?$/,

  /** Decimal number (international format with dot) */
  DECIMAL_EN: /^\d+(\.\d{1,2})?$/,
} as const

// =============================================================================
// LENGTH CONSTRAINTS
// =============================================================================

export const LENGTH_CONSTRAINTS = {
  USERNAME: { MIN: 3, MAX: 20 },
  PASSWORD: { MIN: 8, MAX: 128 },
  EMAIL: { MIN: 5, MAX: 254 },
  NAME: { MIN: 2, MAX: 50 },
  PHONE: { MIN: 10, MAX: 10 },
  AFM: { MIN: 9, MAX: 9 },
  ADT: { MIN: 8, MAX: 8 },
  POSTAL_CODE: { MIN: 5, MAX: 5 },
  IBAN: { MIN: 15, MAX: 34 },
  CARD_NUMBER: { MIN: 16, MAX: 16 },
  ADDRESS: { MIN: 5, MAX: 200 },
  NOTES: { MIN: 0, MAX: 1000 },
  FILENAME: { MIN: 1, MAX: 255 },
} as const

// =============================================================================
// VALUE CONSTRAINTS
// =============================================================================

export const VALUE_CONSTRAINTS = {
  AGE: { MIN: 18, MAX: 120 },
  SALARY: { MIN: 0, MAX: 999_999_999 },
  BALANCE: { MIN: 0, MAX: 999_999_999 },
  TOPUP_AMOUNT: { MIN: 1, MAX: 10_000 },
  PERCENTAGE: { MIN: 0, MAX: 100 },
} as const

// =============================================================================
// FILE VALIDATION
// =============================================================================

export const FILE_VALIDATION = {
  /** Maximum file size in bytes (5MB) */
  MAX_SIZE: 5 * 1024 * 1024,

  /** Minimum file size in bytes (1KB) */
  MIN_SIZE: 1024,

  /** Allowed Excel MIME types */
  EXCEL_TYPES: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
  ],

  /** Allowed CSV MIME types */
  CSV_TYPES: ['text/csv', 'text/plain'],

  /** Allowed PDF MIME types */
  PDF_TYPES: ['application/pdf'],

  /** Allowed image MIME types */
  IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],

  /** Allowed file extensions */
  EXTENSIONS: {
    EXCEL: ['.xlsx', '.xls'],
    CSV: ['.csv'],
    PDF: ['.pdf'],
    IMAGE: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
  },
} as const

// =============================================================================
// ERROR MESSAGES (Greek)
// =============================================================================

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Το πεδίο είναι υποχρεωτικό',
  INVALID_FORMAT: 'Μη έγκυρη μορφή',
  INVALID_EMAIL: 'Μη έγκυρη διεύθυνση email',
  INVALID_PHONE: 'Μη έγκυρος αριθμός τηλεφώνου',
  INVALID_AFM: 'Μη έγκυρο ΑΦΜ (9 ψηφία)',
  INVALID_ADT: 'Μη έγκυρο ΑΔΤ (2 γράμματα + 6 ψηφία)',
  INVALID_IBAN: 'Μη έγκυρος αριθμός IBAN',
  INVALID_PASSWORD: 'Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες, 1 κεφαλαίο, 1 πεζό και 1 αριθμό',
  TOO_SHORT: (min: number) => `Ελάχιστο ${min} χαρακτήρες`,
  TOO_LONG: (max: number) => `Μέγιστο ${max} χαρακτήρες`,
  MIN_VALUE: (min: number) => `Ελάχιστη τιμή: ${min}`,
  MAX_VALUE: (max: number) => `Μέγιστη τιμή: ${max}`,
  FILE_TOO_LARGE: (maxMB: number) => `Το αρχείο είναι πολύ μεγάλο (μέγιστο ${maxMB}MB)`,
  FILE_TOO_SMALL: 'Το αρχείο είναι πολύ μικρό',
  INVALID_FILE_TYPE: (allowed: string) => `Επιτρέπονται μόνο αρχεία: ${allowed}`,
  PASSWORDS_DONT_MATCH: 'Οι κωδικοί δεν ταιριάζουν',
} as const

// =============================================================================
// VALIDATION HELPER FUNCTIONS
// =============================================================================

/**
 * Validate AFM (Greek Tax ID) with checksum
 */
export function validateAFM(afm: string): boolean {
  if (!VALIDATION_PATTERNS.AFM.test(afm)) return false

  // AFM checksum validation
  let sum = 0
  for (let i = 0; i < 8; i++) {
    sum += parseInt(afm[i]) * Math.pow(2, 8 - i)
  }
  const checksum = sum % 11
  const lastDigit = checksum === 10 ? 0 : checksum
  return lastDigit === parseInt(afm[8])
}

/**
 * Validate Greek phone number
 */
export function validatePhone(phone: string): boolean {
  // Remove spaces and dashes
  const cleaned = phone.replace(/[\s-]/g, '')
  return VALIDATION_PATTERNS.PHONE.test(cleaned)
}

/**
 * Validate email
 */
export function validateEmail(email: string): boolean {
  return VALIDATION_PATTERNS.EMAIL.test(email.trim().toLowerCase())
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  valid: boolean
  strength: 'weak' | 'medium' | 'strong'
  missing: string[]
} {
  const missing: string[] = []
  
  if (password.length < 8) missing.push('8 χαρακτήρες')
  if (!/[a-z]/.test(password)) missing.push('πεζό γράμμα')
  if (!/[A-Z]/.test(password)) missing.push('κεφαλαίο γράμμα')
  if (!/\d/.test(password)) missing.push('αριθμό')

  const valid = missing.length === 0
  
  let strength: 'weak' | 'medium' | 'strong' = 'weak'
  if (valid) {
    if (password.length >= 12 && /[!@#$%^&*]/.test(password)) {
      strength = 'strong'
    } else if (password.length >= 10) {
      strength = 'medium'
    }
  }

  return { valid, strength, missing }
}
