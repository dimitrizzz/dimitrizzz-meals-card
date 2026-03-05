/**
 * API Types
 * 
 * Request/response types for API communication.
 */

import type {
  User,
  Beneficiary,
  Card,
  Topup,
  Transaction,
  Company,
  Activity,
  Statistics,
} from './models'

// =============================================================================
// GENERIC API TYPES
// =============================================================================

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: ApiError
  message?: string
  timestamp?: string
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, any>
  stack?: string
}

export interface PaginatedResponse<T = any> {
  data: T[]
  pagination: Pagination
  meta?: Record<string, any>
}

export interface Pagination {
  page: number
  pageSize: number
  totalPages: number
  totalItems: number
  hasNext: boolean
  hasPrev: boolean
}

export interface PaginationParams {
  page?: number
  pageSize?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface FilterParams {
  search?: string
  status?: string
  startDate?: string
  endDate?: string
  [key: string]: any
}

// =============================================================================
// AUTH REQUESTS/RESPONSES
// =============================================================================

export interface LoginRequest {
  username: string
  password: string
  remember?: boolean
}

export interface LoginResponse {
  user: User
  token: string
  refreshToken: string
  expiresIn: number
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface RefreshTokenResponse {
  token: string
  refreshToken: string
  expiresIn: number
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  firstName: string
  lastName: string
  companyId?: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  password: string
}

// =============================================================================
// USER REQUESTS/RESPONSES
// =============================================================================

export interface CreateUserRequest {
  username: string
  email: string
  password: string
  firstName: string
  lastName: string
  role: string
  permissions?: string[]
}

export interface UpdateUserRequest {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  mobile?: string
  address?: any
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

// =============================================================================
// BENEFICIARY REQUESTS/RESPONSES
// =============================================================================

export interface CreateBeneficiaryRequest {
  firstName: string
  lastName: string
  email: string
  phone: string
  mobile?: string
  afm: string
  adt?: string
  dateOfBirth?: string
  address?: any
  monthlyAllowance: number
  department?: string
  position?: string
  employeeId?: string
}

export interface UpdateBeneficiaryRequest {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  mobile?: string
  status?: string
  monthlyAllowance?: number
  department?: string
  position?: string
}

export interface UploadBeneficiariesRequest {
  file: File
  autoIssueCards?: boolean
}

export interface UploadBeneficiariesResponse {
  processed: number
  succeeded: number
  failed: number
  errors: BeneficiaryUploadError[]
}

export interface BeneficiaryUploadError {
  row: number
  field?: string
  value?: any
  error: string
}

export interface BulkUpdateBeneficiariesRequest {
  ids: string[]
  updates: UpdateBeneficiaryRequest
}

export interface BulkDeleteBeneficiariesRequest {
  ids: string[]
  force?: boolean
}

// =============================================================================
// CARD REQUESTS/RESPONSES
// =============================================================================

export interface CreateCardRequest {
  beneficiaryId: string
  cardType: string
  initialBalance?: number
}

export interface OrderCardsRequest {
  beneficiaryIds: string[]
  cardType: string
  deliveryAddress?: any
  notes?: string
}

export interface OrderCardsResponse {
  orderId: string
  cardsOrdered: number
  estimatedDelivery?: string
}

export interface BlockCardRequest {
  cardId: string
  reason: string
}

export interface UnblockCardRequest {
  cardId: string
}

// =============================================================================
// TOPUP REQUESTS/RESPONSES
// =============================================================================

export interface CreateTopupRequest {
  cardId: string
  amount: number
  method: string
  scheduledDate?: string
  description?: string
}

export interface ProcessTopupRequest {
  topupIds: string[]
  force?: boolean
}

export interface ProcessTopupResponse {
  processed: number
  succeeded: number
  failed: number
  results: TopupResult[]
}

export interface TopupResult {
  topupId: string
  success: boolean
  error?: string
}

// =============================================================================
// QUERY TYPES
// =============================================================================

export interface GetBeneficiariesQuery extends PaginationParams, FilterParams {
  status?: string
  department?: string
  hasCard?: boolean
}

export interface GetCardsQuery extends PaginationParams, FilterParams {
  status?: string
  beneficiaryId?: string
  cardType?: string
  minBalance?: number
  maxBalance?: number
}

export interface GetTopupsQuery extends PaginationParams, FilterParams {
  status?: string
  beneficiaryId?: string
  cardId?: string
  method?: string
  minAmount?: number
  maxAmount?: number
}

export interface GetTransactionsQuery extends PaginationParams, FilterParams {
  beneficiaryId?: string
  cardId?: string
  type?: string
  merchantCategory?: string
}

export interface GetActivitiesQuery extends PaginationParams, FilterParams {
  userId?: string
  action?: string
  entity?: string
}

// =============================================================================
// EXPORT TYPES
// =============================================================================

export interface ExportRequest {
  format: 'csv' | 'excel' | 'pdf'
  filters?: FilterParams
  columns?: string[]
}

export interface ExportResponse {
  url: string
  filename: string
  expiresAt: string
}

// =============================================================================
// STATISTICS TYPES
// =============================================================================

export interface GetStatisticsQuery {
  period: 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom'
  startDate?: string
  endDate?: string
}

// =============================================================================
// FILE UPLOAD TYPES
// =============================================================================

export interface FileUploadResponse {
  url: string
  filename: string
  size: number
  mimeType: string
  uploadedAt: string
}
