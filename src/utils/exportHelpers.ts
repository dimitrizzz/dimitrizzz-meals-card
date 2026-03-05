/**
 * Export Helpers
 * 
 * Centralized utilities for exporting data to various formats (CSV, Excel, PDF).
 * Includes progress callbacks, error handling, and Greek character support.
 */

import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

// =============================================================================
// TYPES
// =============================================================================

export interface ExportOptions {
  /** Filename without extension */
  filename?: string
  /** Sheet name for Excel */
  sheetName?: string
  /** Document title for PDF */
  title?: string
  /** Progress callback */
  onProgress?: (progress: number) => void
  /** Success callback */
  onSuccess?: () => void
  /** Error callback */
  onError?: (error: Error) => void
}

export interface ExportResult {
  success: boolean
  error?: string
  filename?: string
}

export type ExportFormat = 'csv' | 'excel' | 'pdf'

export interface TableData {
  headers: string[]
  rows: any[][]
}

// =============================================================================
// CSV EXPORT
// =============================================================================

/**
 * Export data to CSV format
 * 
 * @param data - Table data with headers and rows
 * @param options - Export options
 * @returns Export result
 * 
 * @example
 * ```ts
 * const result = await exportToCSV({
 *   headers: ['Όνομα', 'Email', 'Τηλέφωνο'],
 *   rows: [
 *     ['Δημήτρης', 'test@example.com', '6900000000'],
 *     ['Μαρία', 'maria@example.com', '6911111111']
 *   ]
 * }, {
 *   filename: 'beneficiaries',
 *   onProgress: (p) => console.log(`${p}%`)
 * })
 * ```
 */
export async function exportToCSV(
  data: TableData,
  options: ExportOptions = {}
): Promise<ExportResult> {
  try {
    const { filename = 'export', onProgress, onSuccess, onError } = options

    onProgress?.(10)

    // Escape CSV values (handle quotes and commas)
    const escapeCSV = (value: any): string => {
      const str = String(value ?? '')
      // If contains comma, quote, or newline, wrap in quotes and escape quotes
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    }

    onProgress?.(30)

    // Build CSV content
    const csvRows: string[] = []
    
    // Add headers
    csvRows.push(data.headers.map(escapeCSV).join(','))

    onProgress?.(50)

    // Add data rows
    data.rows.forEach((row) => {
      csvRows.push(row.map(escapeCSV).join(','))
    })

    onProgress?.(70)

    // Create CSV string
    const csvContent = csvRows.join('\n')

    // Add BOM for proper Greek character encoding in Excel
    const BOM = '\uFEFF'
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })

    onProgress?.(90)

    // Download file
    downloadBlob(blob, `${filename}.csv`)

    onProgress?.(100)
    onSuccess?.()

    return { success: true, filename: `${filename}.csv` }
  } catch (error) {
    const err = error as Error
    onError?.(err)
    return { success: false, error: err.message }
  }
}

// =============================================================================
// EXCEL EXPORT
// =============================================================================

/**
 * Export data to Excel (.xlsx) format
 * 
 * @param data - Table data with headers and rows
 * @param options - Export options
 * @returns Export result
 * 
 * @example
 * ```ts
 * const result = await exportToExcel({
 *   headers: ['Όνομα', 'Email', 'ΑΦΜ'],
 *   rows: [
 *     ['Δημήτρης', 'test@example.com', '123456789'],
 *   ]
 * }, {
 *   filename: 'beneficiaries',
 *   sheetName: 'Δικαιούχοι'
 * })
 * ```
 */
export async function exportToExcel(
  data: TableData,
  options: ExportOptions = {}
): Promise<ExportResult> {
  try {
    const {
      filename = 'export',
      sheetName = 'Sheet1',
      onProgress,
      onSuccess,
      onError,
    } = options

    onProgress?.(10)

    // Create worksheet from array of arrays
    const aoa = [data.headers, ...data.rows]
    const worksheet = XLSX.utils.aoa_to_sheet(aoa)

    onProgress?.(40)

    // Set column widths (auto-size)
    const colWidths = data.headers.map((header, i) => {
      const headerLen = header.length
      const maxDataLen = Math.max(
        ...data.rows.map((row) => String(row[i] ?? '').length)
      )
      return { wch: Math.max(headerLen, maxDataLen, 10) }
    })
    worksheet['!cols'] = colWidths

    onProgress?.(60)

    // Create workbook
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)

    onProgress?.(80)

    // Write file
    XLSX.writeFile(workbook, `${filename}.xlsx`)

    onProgress?.(100)
    onSuccess?.()

    return { success: true, filename: `${filename}.xlsx` }
  } catch (error) {
    const err = error as Error
    onError?.(err)
    return { success: false, error: err.message }
  }
}

// =============================================================================
// PDF EXPORT
// =============================================================================

/**
 * Export data to PDF format with Greek character support
 * 
 * @param data - Table data with headers and rows
 * @param options - Export options
 * @returns Export result
 * 
 * @example
 * ```ts
 * const result = await exportToPDF({
 *   headers: ['Όνομα', 'Email', 'Κατάσταση'],
 *   rows: [
 *     ['Δημήτρης Χωρεμιώτης', 'test@example.com', 'Ενεργός'],
 *   ]
 * }, {
 *   filename: 'report',
 *   title: 'Αναφορά Δικαιούχων'
 * })
 * ```
 */
export async function exportToPDF(
  data: TableData,
  options: ExportOptions = {}
): Promise<ExportResult> {
  try {
    const {
      filename = 'export',
      title,
      onProgress,
      onSuccess,
      onError,
    } = options

    onProgress?.(10)

    // Create PDF document
    const doc = new jsPDF({
      orientation: data.headers.length > 5 ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    onProgress?.(30)

    // Add title if provided
    let startY = 15
    if (title) {
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text(title, 14, startY)
      startY += 10
    }

    onProgress?.(50)

    // Add table
    autoTable(doc, {
      head: [data.headers],
      body: data.rows,
      startY,
      styles: {
        font: 'helvetica',
        fontSize: 9,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [37, 99, 235], // Primary blue
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251], // Light gray
      },
      margin: { top: 10, right: 10, bottom: 10, left: 10 },
      didDrawPage: (data) => {
        // Footer
        const pageCount = doc.getNumberOfPages()
        const pageSize = doc.internal.pageSize
        const pageHeight = pageSize.height || pageSize.getHeight()
        
        doc.setFontSize(8)
        doc.setTextColor(100)
        doc.text(
          `Σελίδα ${data.pageNumber} από ${pageCount}`,
          pageSize.width / 2,
          pageHeight - 10,
          { align: 'center' }
        )
      },
    })

    onProgress?.(90)

    // Save PDF
    doc.save(`${filename}.pdf`)

    onProgress?.(100)
    onSuccess?.()

    return { success: true, filename: `${filename}.pdf` }
  } catch (error) {
    const err = error as Error
    onError?.(err)
    return { success: false, error: err.message }
  }
}

// =============================================================================
// MULTI-FORMAT EXPORT
// =============================================================================

/**
 * Export data to multiple formats
 * 
 * @param data - Table data
 * @param formats - Array of formats to export
 * @param options - Export options
 * @returns Array of export results
 */
export async function exportToMultipleFormats(
  data: TableData,
  formats: ExportFormat[],
  options: ExportOptions = {}
): Promise<ExportResult[]> {
  const results: ExportResult[] = []

  for (const format of formats) {
    let result: ExportResult

    switch (format) {
      case 'csv':
        result = await exportToCSV(data, options)
        break
      case 'excel':
        result = await exportToExcel(data, options)
        break
      case 'pdf':
        result = await exportToPDF(data, options)
        break
      default:
        result = { success: false, error: `Unknown format: ${format}` }
    }

    results.push(result)
  }

  return results
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Download a blob as a file
 */
function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'

  document.body.appendChild(link)
  link.click()

  // Cleanup
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Convert JSON array to table data format
 */
export function jsonToTableData(
  json: any[],
  columns?: string[]
): TableData {
  if (json.length === 0) {
    return { headers: [], rows: [] }
  }

  // Determine headers
  const headers = columns || Object.keys(json[0])

  // Extract rows
  const rows = json.map((item) =>
    headers.map((header) => item[header] ?? '')
  )

  return { headers, rows }
}

/**
 * Format bytes to human-readable size
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

/**
 * Generate filename with timestamp
 */
export function generateFilename(base: string, extension?: string): string {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
  const ext = extension ? `.${extension}` : ''
  return `${base}_${timestamp}${ext}`
}
