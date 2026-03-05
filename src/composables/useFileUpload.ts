/**
 * OWASP-Compliant File Upload Validation Composable
 * 
 * Security features:
 * - File type whitelist (MIME type + extension validation)
 * - File size limits
 * - Magic number validation for images
 * - Filename sanitization
 * - Content validation
 * 
 * @see https://owasp.org/www-community/vulnerabilities/Unrestricted_File_Upload
 */

import { ref, type Ref } from 'vue'
import * as XLSX from 'xlsx'

// =============================================================================
// TYPES
// =============================================================================

export type AllowedFileType = 'excel' | 'csv' | 'pdf' | 'image'

export interface FileValidationConfig {
  /** Allowed file types */
  allowedTypes: AllowedFileType[]
  /** Maximum file size in bytes (default: 5MB) */
  maxSize?: number
  /** Minimum file size in bytes (default: 1KB) */
  minSize?: number
  /** Allow multiple files */
  multiple?: boolean
  /** Custom validation function */
  customValidator?: (file: File) => Promise<FileValidationResult>
}

export interface FileValidationResult {
  valid: boolean
  error?: string
  errorCode?: FileValidationErrorCode
}

export type FileValidationErrorCode =
  | 'INVALID_TYPE'
  | 'FILE_TOO_LARGE'
  | 'FILE_TOO_SMALL'
  | 'INVALID_NAME'
  | 'INVALID_CONTENT'
  | 'CORRUPTED_FILE'
  | 'MAGIC_NUMBER_MISMATCH'
  | 'CUSTOM_VALIDATION_FAILED'

export interface ParsedExcelData {
  headers: string[]
  rows: any[][]
  json: any[]
}

// =============================================================================
// CONSTANTS
// =============================================================================

const FILE_TYPE_CONFIG = {
  excel: {
    mimeTypes: [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel', // .xls
    ],
    extensions: ['.xlsx', '.xls'],
    magicNumbers: [
      [0x50, 0x4b, 0x03, 0x04], // ZIP (XLSX)
      [0xd0, 0xcf, 0x11, 0xe0], // OLE2 (XLS)
    ],
  },
  csv: {
    mimeTypes: ['text/csv', 'text/plain'],
    extensions: ['.csv'],
    magicNumbers: [], // CSV has no magic number
  },
  pdf: {
    mimeTypes: ['application/pdf'],
    extensions: ['.pdf'],
    magicNumbers: [[0x25, 0x50, 0x44, 0x46]], // %PDF
  },
  image: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    extensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
    magicNumbers: [
      [0xff, 0xd8, 0xff], // JPEG
      [0x89, 0x50, 0x4e, 0x47], // PNG
      [0x47, 0x49, 0x46, 0x38], // GIF
      [0x52, 0x49, 0x46, 0x46], // WEBP
    ],
  },
} as const

const DEFAULT_MAX_SIZE = 5 * 1024 * 1024 // 5MB
const DEFAULT_MIN_SIZE = 1024 // 1KB

// Dangerous filename patterns (OWASP)
const DANGEROUS_FILENAME_PATTERNS = [
  /\.\./g, // Path traversal
  /[<>:"|?*]/g, // Invalid Windows chars
  /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\..*)?$/i, // Windows reserved names
  /\0/g, // Null bytes
  /[^\x20-\x7E]/g, // Non-printable ASCII except space
]

// =============================================================================
// VALIDATION FUNCTIONS
// =============================================================================

/**
 * Sanitize filename to prevent path traversal and injection attacks
 */
function sanitizeFilename(filename: string): string {
  let sanitized = filename.trim()

  // Remove dangerous patterns
  DANGEROUS_FILENAME_PATTERNS.forEach((pattern) => {
    sanitized = sanitized.replace(pattern, '')
  })

  // Limit length
  const MAX_FILENAME_LENGTH = 255
  if (sanitized.length > MAX_FILENAME_LENGTH) {
    const ext = sanitized.slice(sanitized.lastIndexOf('.'))
    sanitized = sanitized.slice(0, MAX_FILENAME_LENGTH - ext.length) + ext
  }

  return sanitized || 'unnamed'
}

/**
 * Validate file extension against allowed types
 */
function validateExtension(
  filename: string,
  allowedTypes: AllowedFileType[]
): FileValidationResult {
  const ext = filename.toLowerCase().slice(filename.lastIndexOf('.'))

  for (const type of allowedTypes) {
    if (FILE_TYPE_CONFIG[type].extensions.includes(ext)) {
      return { valid: true }
    }
  }

  return {
    valid: false,
    error: `Μη έγκυρος τύπος αρχείου. Επιτρέπονται: ${allowedTypes
      .map((t) => FILE_TYPE_CONFIG[t].extensions.join(', '))
      .join(', ')}`,
    errorCode: 'INVALID_TYPE',
  }
}

/**
 * Validate MIME type against allowed types
 */
function validateMimeType(
  file: File,
  allowedTypes: AllowedFileType[]
): FileValidationResult {
  for (const type of allowedTypes) {
    if (FILE_TYPE_CONFIG[type].mimeTypes.includes(file.type)) {
      return { valid: true }
    }
  }

  return {
    valid: false,
    error: `Μη έγκυρος τύπος MIME: ${file.type}`,
    errorCode: 'INVALID_TYPE',
  }
}

/**
 * Validate file size
 */
function validateFileSize(
  file: File,
  maxSize: number,
  minSize: number
): FileValidationResult {
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `Το αρχείο είναι πολύ μεγάλο (${formatBytes(file.size)}). Μέγιστο: ${formatBytes(maxSize)}`,
      errorCode: 'FILE_TOO_LARGE',
    }
  }

  if (file.size < minSize) {
    return {
      valid: false,
      error: `Το αρχείο είναι πολύ μικρό (${formatBytes(file.size)}). Ελάχιστο: ${formatBytes(minSize)}`,
      errorCode: 'FILE_TOO_SMALL',
    }
  }

  return { valid: true }
}

/**
 * Validate magic numbers (file signature) to prevent MIME type spoofing
 */
async function validateMagicNumbers(
  file: File,
  allowedTypes: AllowedFileType[]
): Promise<FileValidationResult> {
  // Read first 8 bytes
  const buffer = await file.slice(0, 8).arrayBuffer()
  const bytes = new Uint8Array(buffer)

  for (const type of allowedTypes) {
    const magicNumbers = FILE_TYPE_CONFIG[type].magicNumbers

    // Skip if no magic numbers defined (e.g., CSV)
    if (magicNumbers.length === 0) continue

    for (const magic of magicNumbers) {
      let matches = true
      for (let i = 0; i < magic.length; i++) {
        if (bytes[i] !== magic[i]) {
          matches = false
          break
        }
      }
      if (matches) {
        return { valid: true }
      }
    }
  }

  // If we have magic numbers to check and none matched
  const typesWithMagic = allowedTypes.filter(
    (t) => FILE_TYPE_CONFIG[t].magicNumbers.length > 0
  )

  if (typesWithMagic.length > 0) {
    return {
      valid: false,
      error: 'Το αρχείο δεν ταιριάζει με τον αναμενόμενο τύπο (πιθανή παραποίηση)',
      errorCode: 'MAGIC_NUMBER_MISMATCH',
    }
  }

  return { valid: true }
}

/**
 * Validate Excel file content structure
 */
async function validateExcelContent(file: File): Promise<FileValidationResult> {
  try {
    const buffer = await file.arrayBuffer()
    const data = new Uint8Array(buffer)
    const workbook = XLSX.read(data, { type: 'array' })

    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      return {
        valid: false,
        error: 'Το αρχείο Excel δεν περιέχει φύλλα εργασίας',
        errorCode: 'INVALID_CONTENT',
      }
    }

    const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
    if (!firstSheet) {
      return {
        valid: false,
        error: 'Αδυναμία ανάγνωσης του φύλλου εργασίας',
        errorCode: 'CORRUPTED_FILE',
      }
    }

    return { valid: true }
  } catch (error) {
    return {
      valid: false,
      error: 'Κατεστραμμένο ή μη έγκυρο αρχείο Excel',
      errorCode: 'CORRUPTED_FILE',
    }
  }
}

/**
 * Format bytes to human-readable string
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// =============================================================================
// COMPOSABLE
// =============================================================================

export function useFileUpload(config: FileValidationConfig) {
  const isValidating = ref(false)
  const error = ref<string | null>(null)
  const errorCode = ref<FileValidationErrorCode | null>(null)

  /**
   * Validate a single file with comprehensive checks
   */
  async function validateFile(file: File): Promise<FileValidationResult> {
    isValidating.value = true
    error.value = null
    errorCode.value = null

    try {
      // 1. Sanitize filename
      const sanitizedName = sanitizeFilename(file.name)
      if (sanitizedName !== file.name && sanitizedName === 'unnamed') {
        return {
          valid: false,
          error: 'Μη έγκυρο όνομα αρχείου',
          errorCode: 'INVALID_NAME',
        }
      }

      // 2. Validate extension
      const extResult = validateExtension(file.name, config.allowedTypes)
      if (!extResult.valid) return extResult

      // 3. Validate MIME type
      const mimeResult = validateMimeType(file, config.allowedTypes)
      if (!mimeResult.valid) return mimeResult

      // 4. Validate file size
      const sizeResult = validateFileSize(
        file,
        config.maxSize ?? DEFAULT_MAX_SIZE,
        config.minSize ?? DEFAULT_MIN_SIZE
      )
      if (!sizeResult.valid) return sizeResult

      // 5. Validate magic numbers (deep validation)
      const magicResult = await validateMagicNumbers(file, config.allowedTypes)
      if (!magicResult.valid) return magicResult

      // 6. Content-specific validation
      if (config.allowedTypes.includes('excel')) {
        const contentResult = await validateExcelContent(file)
        if (!contentResult.valid) return contentResult
      }

      // 7. Custom validation
      if (config.customValidator) {
        const customResult = await config.customValidator(file)
        if (!customResult.valid) return customResult
      }

      return { valid: true }
    } catch (err) {
      return {
        valid: false,
        error: 'Σφάλμα κατά την επικύρωση του αρχείου',
        errorCode: 'CORRUPTED_FILE',
      }
    } finally {
      isValidating.value = false
    }
  }

  /**
   * Validate multiple files
   */
  async function validateFiles(files: FileList | File[]): Promise<{
    valid: boolean
    results: Map<string, FileValidationResult>
  }> {
    const results = new Map<string, FileValidationResult>()
    const fileArray = Array.from(files)

    for (const file of fileArray) {
      const result = await validateFile(file)
      results.set(file.name, result)
    }

    const allValid = Array.from(results.values()).every((r) => r.valid)
    return { valid: allValid, results }
  }

  /**
   * Parse and validate Excel file, returning structured data
   */
  async function parseExcelFile(file: File): Promise<{
    valid: boolean
    data?: ParsedExcelData
    error?: string
  }> {
    const validationResult = await validateFile(file)
    if (!validationResult.valid) {
      return {
        valid: false,
        error: validationResult.error,
      }
    }

    try {
      const buffer = await file.arrayBuffer()
      const data = new Uint8Array(buffer)
      const workbook = XLSX.read(data, { type: 'array' })
      const firstSheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[firstSheetName]

      // Parse to JSON
      const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' })

      // Parse to array of arrays
      const aoa = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' }) as any[][]

      const headers = aoa[0] as string[]
      const rows = aoa.slice(1)

      return {
        valid: true,
        data: {
          headers,
          rows,
          json,
        },
      }
    } catch (err) {
      return {
        valid: false,
        error: 'Αποτυχία ανάλυσης του αρχείου Excel',
      }
    }
  }

  /**
   * Create a file input handler with built-in validation
   */
  function createFileInputHandler(
    onSuccess: (file: File | File[]) => void | Promise<void>,
    onError?: (error: string, code?: FileValidationErrorCode) => void
  ) {
    return async (event: Event) => {
      const input = event.target as HTMLInputElement
      const files = input.files

      if (!files || files.length === 0) return

      if (config.multiple) {
        const { valid, results } = await validateFiles(files)
        if (valid) {
          await onSuccess(Array.from(files))
        } else {
          const firstError = Array.from(results.values()).find((r) => !r.valid)
          if (firstError && onError) {
            onError(firstError.error!, firstError.errorCode)
          }
          error.value = firstError?.error || 'Σφάλμα επικύρωσης'
          errorCode.value = firstError?.errorCode || null
        }
      } else {
        const file = files[0]
        const result = await validateFile(file)
        if (result.valid) {
          await onSuccess(file)
        } else {
          if (onError) {
            onError(result.error!, result.errorCode)
          }
          error.value = result.error!
          errorCode.value = result.errorCode || null
        }
      }

      // Clear input for re-upload
      input.value = ''
    }
  }

  return {
    // State
    isValidating,
    error,
    errorCode,

    // Methods
    validateFile,
    validateFiles,
    parseExcelFile,
    createFileInputHandler,
    sanitizeFilename,
  }
}
