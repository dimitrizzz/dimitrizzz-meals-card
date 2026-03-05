/**
 * UI Constants
 * 
 * Colors, sizes, breakpoints, transitions, and other UI-related constants.
 */

// =============================================================================
// COLORS
// =============================================================================

export const COLORS = {
  // Primary colors
  PRIMARY: '#2563eb',
  PRIMARY_HOVER: '#1d4ed8',
  PRIMARY_LIGHT: '#eef6ff',

  // Semantic colors
  SUCCESS: '#16a34a',
  SUCCESS_LIGHT: '#f0fdf4',
  ERROR: '#dc2626',
  ERROR_LIGHT: '#fef2f2',
  WARNING: '#f59e0b',
  WARNING_LIGHT: '#fffbeb',
  INFO: '#0891b2',
  INFO_LIGHT: '#ecfeff',

  // Neutral colors
  WHITE: '#ffffff',
  BLACK: '#000000',
  GRAY_50: '#f9fafb',
  GRAY_100: '#f3f4f6',
  GRAY_200: '#e5e7eb',
  GRAY_300: '#d1d5db',
  GRAY_400: '#9ca3af',
  GRAY_500: '#6b7280',
  GRAY_600: '#4b5563',
  GRAY_700: '#374151',
  GRAY_800: '#1f2937',
  GRAY_900: '#111827',

  // Background
  BG_PRIMARY: '#f7f9fc',
  BG_SECONDARY: '#f5f7fb',
  PANEL_BG: '#ffffff',

  // Text
  TEXT_PRIMARY: '#1f2937',
  TEXT_SECONDARY: '#6b7280',
  TEXT_MUTED: '#9ca3af',

  // Border
  BORDER_DEFAULT: '#e5e7eb',
  BORDER_LIGHT: '#f3f4f6',
  BORDER_DARK: '#d1d5db',
} as const

// =============================================================================
// SIZES
// =============================================================================

export const SIZES = {
  // Spacing scale (in pixels)
  XS: 4,
  SM: 8,
  MD: 16,
  LG: 24,
  XL: 32,
  XXL: 48,

  // Component sizes
  BUTTON: {
    XS: { HEIGHT: 24, PADDING_X: 8, PADDING_Y: 4, FONT_SIZE: 12 },
    SM: { HEIGHT: 32, PADDING_X: 12, PADDING_Y: 6, FONT_SIZE: 14 },
    MD: { HEIGHT: 40, PADDING_X: 16, PADDING_Y: 8, FONT_SIZE: 14 },
    LG: { HEIGHT: 48, PADDING_X: 20, PADDING_Y: 10, FONT_SIZE: 16 },
  },

  INPUT: {
    SM: { HEIGHT: 32, PADDING_X: 12, PADDING_Y: 6, FONT_SIZE: 14 },
    MD: { HEIGHT: 40, PADDING_X: 16, PADDING_Y: 8, FONT_SIZE: 14 },
    LG: { HEIGHT: 48, PADDING_X: 20, PADDING_Y: 10, FONT_SIZE: 16 },
  },

  ICON: {
    XS: 12,
    SM: 16,
    MD: 20,
    LG: 24,
    XL: 32,
    XXL: 48,
  },

  BORDER_RADIUS: {
    SM: 4,
    MD: 8,
    LG: 12,
    XL: 16,
    FULL: 9999,
  },
} as const

// =============================================================================
// BREAKPOINTS
// =============================================================================

export const BREAKPOINTS = {
  XS: 0,
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536,
} as const

export const MEDIA_QUERIES = {
  XS: `@media (min-width: ${BREAKPOINTS.XS}px)`,
  SM: `@media (min-width: ${BREAKPOINTS.SM}px)`,
  MD: `@media (min-width: ${BREAKPOINTS.MD}px)`,
  LG: `@media (min-width: ${BREAKPOINTS.LG}px)`,
  XL: `@media (min-width: ${BREAKPOINTS.XL}px)`,
  XXL: `@media (min-width: ${BREAKPOINTS.XXL}px)`,
} as const

// =============================================================================
// TRANSITIONS
// =============================================================================

export const TRANSITIONS = {
  FAST: '150ms',
  NORMAL: '300ms',
  SLOW: '500ms',
  EASE_IN_OUT: 'cubic-bezier(0.4, 0, 0.2, 1)',
  EASE_IN: 'cubic-bezier(0.4, 0, 1, 1)',
  EASE_OUT: 'cubic-bezier(0, 0, 0.2, 1)',
} as const

// =============================================================================
// Z-INDEX LAYERS
// =============================================================================

export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
  NOTIFICATION: 1080,
} as const

// =============================================================================
// LAYOUT
// =============================================================================

export const LAYOUT = {
  SIDEBAR: {
    WIDTH_EXPANDED: 260,
    WIDTH_COLLAPSED: 60,
  },

  HEADER: {
    HEIGHT: 64,
  },

  FOOTER: {
    HEIGHT: 48,
  },

  CONTAINER: {
    MAX_WIDTH: 1280,
  },
} as const

// =============================================================================
// PAGINATION
// =============================================================================

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
  MAX_VISIBLE_PAGES: 5,
} as const

// =============================================================================
// STORAGE KEYS
// =============================================================================

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth-token',
  REFRESH_TOKEN: 'refresh-token',
  USER: 'user',
  SIDEBAR_COLLAPSED: 'sidebar-collapsed',
  THEME: 'theme',
  LANGUAGE: 'language',
  RECENT_SEARCHES: 'recent-searches',
  TABLE_PREFERENCES: 'table-preferences',
} as const

// =============================================================================
// NOTIFICATION SETTINGS
// =============================================================================

export const NOTIFICATION = {
  DURATION: {
    SHORT: 3000,
    MEDIUM: 5000,
    LONG: 10000,
    PERSISTENT: 0,
  },

  POSITION: {
    TOP_LEFT: 'top-left',
    TOP_CENTER: 'top-center',
    TOP_RIGHT: 'top-right',
    BOTTOM_LEFT: 'bottom-left',
    BOTTOM_CENTER: 'bottom-center',
    BOTTOM_RIGHT: 'bottom-right',
  },

  MAX_VISIBLE: 3,
} as const

// =============================================================================
// ANIMATION DURATIONS
// =============================================================================

export const ANIMATION = {
  FADE_IN: 200,
  FADE_OUT: 150,
  SLIDE_IN: 300,
  SLIDE_OUT: 250,
  SCALE_IN: 200,
  SCALE_OUT: 150,
} as const

// =============================================================================
// DEBOUNCE/THROTTLE DELAYS
// =============================================================================

export const DELAYS = {
  SEARCH: 300,
  AUTOSAVE: 1000,
  RESIZE: 200,
  SCROLL: 100,
} as const
