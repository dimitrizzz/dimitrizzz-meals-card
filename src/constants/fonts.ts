/**
 * Font Constants
 * 
 * Font paths, names, and font-related configurations.
 */

// =============================================================================
// FONT PATHS
// =============================================================================

/** Base path for fonts in assets (for Vite imports) */
export const FONT_ASSETS_PATH = '/src/assets/fonts'

/** Base path for fonts in public (for direct URLs) */
export const FONT_PUBLIC_PATH = '/fonts'

// =============================================================================
// FONT FAMILIES
// =============================================================================

export const FONT_FAMILIES = {
  PRIMARY: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, sans-serif',
  SECONDARY: 'Roboto, "Helvetica Neue", Arial, sans-serif',
  MONOSPACE: '"Courier New", Courier, monospace',
} as const

// =============================================================================
// FONT WEIGHTS
// =============================================================================

export const FONT_WEIGHTS = {
  THIN: 100,
  EXTRA_LIGHT: 200,
  LIGHT: 300,
  NORMAL: 400,
  MEDIUM: 500,
  SEMI_BOLD: 600,
  BOLD: 700,
  EXTRA_BOLD: 800,
  BLACK: 900,
} as const

// =============================================================================
// FONT SIZES
// =============================================================================

export const FONT_SIZES = {
  XS: '0.75rem',    // 12px
  SM: '0.875rem',   // 14px
  BASE: '1rem',     // 16px
  LG: '1.125rem',   // 18px
  XL: '1.25rem',    // 20px
  '2XL': '1.5rem',  // 24px
  '3XL': '1.875rem',// 30px
  '4XL': '2.25rem', // 36px
  '5XL': '3rem',    // 48px
} as const

// =============================================================================
// LINE HEIGHTS
// =============================================================================

export const LINE_HEIGHTS = {
  NONE: 1,
  TIGHT: 1.25,
  SNUG: 1.375,
  NORMAL: 1.5,
  RELAXED: 1.625,
  LOOSE: 2,
} as const

// =============================================================================
// LETTER SPACING
// =============================================================================

export const LETTER_SPACING = {
  TIGHTER: '-0.05em',
  TIGHT: '-0.025em',
  NORMAL: '0',
  WIDE: '0.025em',
  WIDER: '0.05em',
  WIDEST: '0.1em',
} as const

// =============================================================================
// PDF FONTS (for jsPDF)
// =============================================================================

/**
 * Roboto font for PDF generation (supports Greek characters)
 * This is loaded from public/fonts/ for jsPDF
 */
export const PDF_FONTS = {
  ROBOTO: {
    name: 'Roboto',
    normal: `${FONT_PUBLIC_PATH}/Roboto-normal.js`,
    bold: `${FONT_PUBLIC_PATH}/Roboto-bold.js`,
  },
} as const

// =============================================================================
// GOOGLE FONTS (already loaded in index.html)
// =============================================================================

export const GOOGLE_FONTS = {
  INTER: {
    family: 'Inter',
    weights: [300, 400, 500, 600, 700, 800, 900],
    url: 'https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap',
  },
} as const
