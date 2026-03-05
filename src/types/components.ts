/**
 * Component Types
 * 
 * Props, emits, and component-specific types.
 */

import type { RouteLocationRaw } from 'vue-router'

// =============================================================================
// BUTTON COMPONENT
// =============================================================================

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link' | 'success'

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  disabled?: boolean
  loading?: boolean
  noShadow?: boolean
  type?: 'button' | 'submit' | 'reset'
  to?: RouteLocationRaw | null
}

// =============================================================================
// INPUT COMPONENT
// =============================================================================

export type InputType = 
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'
  | 'time'
  | 'datetime-local'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps {
  modelValue?: string | number
  type?: InputType
  size?: InputSize
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  maxlength?: number
  minlength?: number
  min?: number
  max?: number
  step?: number
  pattern?: string
  autocomplete?: string
}

export interface InputEmits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
}

// =============================================================================
// DATA TABLE COMPONENT
// =============================================================================

export interface DataTableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
  thClass?: string
  tdClass?: string
  formatter?: (value: any, row: any) => string
}

export interface DataTableProps {
  columns: DataTableColumn[]
  data: any[]
  loading?: boolean
  emptyMessage?: string
  page?: number
  pageSize?: number
  showPagination?: boolean
  rowKey?: string | ((item: any, index: number) => string | number)
  selectable?: boolean
  selectedRows?: any[]
}

export interface DataTableEmits {
  (e: 'update:page', page: number): void
  (e: 'update:selectedRows', rows: any[]): void
  (e: 'rowClick', row: any, index: number): void
  (e: 'sort', column: string, direction: 'asc' | 'desc'): void
}

// =============================================================================
// MODAL COMPONENT
// =============================================================================

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps {
  modelValue: boolean
  title?: string
  size?: ModalSize
  closable?: boolean
  closeOnOverlay?: boolean
  closeOnEscape?: boolean
  showFooter?: boolean
  persistent?: boolean
}

export interface ModalEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}

// =============================================================================
// BADGE COMPONENT
// =============================================================================

export type BadgeVariant = 
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'neutral'

export type BadgeSize = 'sm' | 'md' | 'lg'

export interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  rounded?: boolean
}

// =============================================================================
// NOTIFICATION COMPONENT
// =============================================================================

export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface NotificationProps {
  id: string
  type: NotificationType
  title?: string
  message: string
  duration?: number
  closable?: boolean
}

export interface NotificationEmits {
  (e: 'close', id: string): void
}

// =============================================================================
// SIDEBAR COMPONENT
// =============================================================================

export interface SidebarMenuItem {
  id: string
  label: string
  icon?: any
  to?: RouteLocationRaw
  children?: SidebarMenuItem[]
  badge?: string | number
  disabled?: boolean
}

export interface SidebarProps {
  collapsed?: boolean
  items: SidebarMenuItem[]
}

export interface SidebarEmits {
  (e: 'update:collapsed', value: boolean): void
  (e: 'menuClick', item: SidebarMenuItem): void
}

// =============================================================================
// SELECT COMPONENT
// =============================================================================

export interface SelectOption {
  label: string
  value: any
  disabled?: boolean
  group?: string
}

export interface SelectProps {
  modelValue?: any
  options: SelectOption[]
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  multiple?: boolean
  searchable?: boolean
  clearable?: boolean
  loading?: boolean
  size?: InputSize
}

export interface SelectEmits {
  (e: 'update:modelValue', value: any): void
  (e: 'change', value: any): void
  (e: 'search', query: string): void
}

// =============================================================================
// FILE UPLOAD COMPONENT
// =============================================================================

export interface FileUploadProps {
  modelValue?: File | File[] | null
  accept?: string
  multiple?: boolean
  maxSize?: number
  maxFiles?: number
  disabled?: boolean
  dragDrop?: boolean
}

export interface FileUploadEmits {
  (e: 'update:modelValue', value: File | File[] | null): void
  (e: 'change', files: File[]): void
  (e: 'error', error: string): void
}

// =============================================================================
// FORM COMPONENT
// =============================================================================

export interface FormField {
  name: string
  label: string
  type: InputType | 'select' | 'textarea' | 'checkbox' | 'radio'
  value?: any
  placeholder?: string
  required?: boolean
  validation?: ValidationRule[]
  options?: SelectOption[]
  disabled?: boolean
  hidden?: boolean
}

export interface ValidationRule {
  type: 'required' | 'email' | 'min' | 'max' | 'pattern' | 'custom'
  value?: any
  message: string
  validator?: (value: any) => boolean
}

export interface FormProps {
  fields: FormField[]
  loading?: boolean
  disabled?: boolean
}

export interface FormEmits {
  (e: 'submit', values: Record<string, any>): void
  (e: 'change', field: string, value: any): void
  (e: 'validate', errors: Record<string, string[]>): void
}
