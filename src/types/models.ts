/**
 * Data Models
 * 
 * Core business domain models for the application.
 */

// =============================================================================
// USER
// =============================================================================

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  username: string
  role: UserRole
  permissions: string[]
  afm?: string
  adt?: string
  mobile?: string
  phone?: string
  address?: Address
  createdAt?: string
  updatedAt?: string
}

export type UserRole = 'admin' | 'manager' | 'employee' | 'viewer'

export interface Address {
  street: string
  city: string
  postalCode: string
  country: string
}

// =============================================================================
// BENEFICIARY
// =============================================================================

export interface Beneficiary {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  mobile?: string
  afm: string
  adt?: string
  dateOfBirth?: string
  address?: Address
  status: BeneficiaryStatus
  cardNumber?: string
  balance: number
  monthlyAllowance: number
  companyId: string
  department?: string
  position?: string
  employeeId?: string
  hireDate?: string
  benefits?: Benefit[]
  createdAt: string
  updatedAt: string
}

export type BeneficiaryStatus = 'active' | 'inactive' | 'pending' | 'suspended'

export interface Benefit {
  id: string
  type: BenefitType
  amount: number
  startDate: string
  endDate?: string
  description?: string
}

export type BenefitType = 'meal_card' | 'transportation' | 'insurance' | 'bonus' | 'other'

// =============================================================================
// CARD
// =============================================================================

export interface Card {
  id: string
  cardNumber: string
  beneficiaryId: string
  beneficiary?: Beneficiary
  status: CardStatus
  balance: number
  currency: string
  issueDate: string
  expiryDate: string
  lastTopupDate?: string
  lastTransactionDate?: string
  isBlocked: boolean
  blockReason?: string
  cardType: CardType
  provider: string
  createdAt: string
  updatedAt: string
}

export type CardStatus = 'active' | 'inactive' | 'blocked' | 'expired' | 'pending'

export type CardType = 'physical' | 'virtual' | 'temporary'

// =============================================================================
// TOPUP
// =============================================================================

export interface Topup {
  id: string
  cardId: string
  card?: Card
  beneficiaryId: string
  beneficiary?: Beneficiary
  amount: number
  currency: string
  status: TopupStatus
  method: TopupMethod
  reference?: string
  description?: string
  processedBy?: string
  processedAt?: string
  scheduledDate?: string
  completedDate?: string
  failureReason?: string
  createdAt: string
  updatedAt: string
}

export type TopupStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'

export type TopupMethod = 'bank_transfer' | 'card' | 'cash' | 'payroll' | 'automatic'

// =============================================================================
// TRANSACTION
// =============================================================================

export interface Transaction {
  id: string
  cardId: string
  card?: Card
  beneficiaryId: string
  beneficiary?: Beneficiary
  type: TransactionType
  amount: number
  currency: string
  balance: number
  merchant?: Merchant
  description?: string
  reference?: string
  date: string
  status: TransactionStatus
  createdAt: string
}

export type TransactionType = 'topup' | 'purchase' | 'refund' | 'reversal' | 'fee'

export type TransactionStatus = 'completed' | 'pending' | 'failed' | 'cancelled'

export interface Merchant {
  id: string
  name: string
  category: string
  location?: string
}

// =============================================================================
// COMPANY
// =============================================================================

export interface Company {
  id: string
  name: string
  afm: string
  doy?: string
  legalForm?: string
  address: Address
  phone: string
  email: string
  website?: string
  employees: number
  availableBalance: number
  totalAllocated: number
  cardOrders: number
  activeCards: number
  settings?: CompanySettings
  createdAt: string
  updatedAt: string
}

export interface CompanySettings {
  defaultMonthlyAllowance: number
  allowOverdraft: boolean
  overdraftLimit: number
  autoTopupEnabled: boolean
  autoTopupDay: number
  notificationEmail: string
  notificationSMS: boolean
}

// =============================================================================
// HISTORY & ACTIVITY
// =============================================================================

export interface Activity {
  id: string
  userId: string
  user?: User
  action: ActivityAction
  entity: ActivityEntity
  entityId: string
  description: string
  metadata?: Record<string, any>
  ipAddress?: string
  userAgent?: string
  timestamp: string
}

export type ActivityAction = 
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'login'
  | 'logout'
  | 'export'
  | 'import'
  | 'block'
  | 'unblock'

export type ActivityEntity =
  | 'user'
  | 'beneficiary'
  | 'card'
  | 'topup'
  | 'transaction'
  | 'company'
  | 'settings'

// =============================================================================
// STATISTICS
// =============================================================================

export interface Statistics {
  period: StatisticsPeriod
  totalCards: number
  activeCards: number
  inactiveCards: number
  totalBeneficiaries: number
  activeBeneficiaries: number
  totalTopups: number
  topupAmount: number
  totalTransactions: number
  transactionAmount: number
  averageCardBalance: number
  topMerchants: TopMerchant[]
  dailyUsage: DailyUsage[]
}

export type StatisticsPeriod = 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom'

export interface TopMerchant {
  merchantId: string
  merchantName: string
  category: string
  transactionCount: number
  totalAmount: number
}

export interface DailyUsage {
  date: string
  transactionCount: number
  amount: number
  uniqueCards: number
}
