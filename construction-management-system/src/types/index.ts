// TypeScript types for the Civil Construction Management System

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// User & Auth
export type UserRole = 
  | 'ADMIN'
  | 'PROJECT_MANAGER'
  | 'SITE_ENGINEER'
  | 'SUPERVISOR'
  | 'WORKER'
  | 'ACCOUNTANT'
  | 'CLIENT'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  lastName: string
  role?: UserRole
}

// Project
export type ProjectStatus = 
  | 'PLANNING'
  | 'BIDDING'
  | 'APPROVED'
  | 'IN_PROGRESS'
  | 'ON_HOLD'
  | 'COMPLETED'
  | 'CANCELLED'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface Project {
  id: string
  name: string
  description?: string
  code: string
  status: ProjectStatus
  priority: Priority
  startDate: Date
  endDate?: Date
  actualEndDate?: Date
  budget: number
  spentAmount: number
  address?: string
  city?: string
  state?: string
  zipCode?: string
  latitude?: number
  longitude?: number
  managerId?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateProjectInput {
  name: string
  description?: string
  status?: ProjectStatus
  priority?: Priority
  startDate: Date
  endDate?: Date
  budget: number
  address?: string
  city?: string
  state?: string
  zipCode?: string
  managerId?: string
}

export interface UpdateProjectInput extends Partial<CreateProjectInput> {
  status?: ProjectStatus
  actualEndDate?: Date
  spentAmount?: number
}

// Task
export type TaskStatus = 
  | 'TODO'
  | 'IN_PROGRESS'
  | 'REVIEW'
  | 'COMPLETED'
  | 'BLOCKED'

export interface Task {
  id: string
  projectId: string
  phaseId?: string
  title: string
  description?: string
  status: TaskStatus
  priority: Priority
  startDate?: Date
  dueDate?: Date
  completedAt?: Date
  estimatedHours?: number
  actualHours?: number
  assignedToId?: string
  createdById: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateTaskInput {
  projectId: string
  phaseId?: string
  title: string
  description?: string
  status?: TaskStatus
  priority?: Priority
  startDate?: Date
  dueDate?: Date
  estimatedHours?: number
  assignedToId?: string
}

// Worker
export type SkillLevel = 
  | 'APPRENTICE'
  | 'JUNIOR'
  | 'MID_LEVEL'
  | 'SENIOR'
  | 'MASTER'

export type WorkerStatus = 
  | 'ACTIVE'
  | 'ON_LEAVE'
  | 'TERMINATED'
  | 'ASSIGNED'

export interface Worker {
  id: string
  employeeId: string
  firstName: string
  lastName: string
  email?: string
  phone?: string
  position?: string
  skillLevel: SkillLevel
  trade?: string
  certifications: string[]
  hireDate: Date
  endDate?: Date
  hourlyRate: number
  status: WorkerStatus
  createdAt: Date
  updatedAt: Date
}

export interface CreateWorkerInput {
  employeeId: string
  firstName: string
  lastName: string
  email?: string
  phone?: string
  position?: string
  skillLevel?: SkillLevel
  trade?: string
  certifications?: string[]
  hireDate: Date
  hourlyRate: number
}

// Equipment
export type EquipmentType = 
  | 'EXCAVATOR'
  | 'BULLDOZER'
  | 'CRANE'
  | 'LOADER'
  | 'TRUCK'
  | 'COMPACTOR'
  | 'GENERATOR'
  | 'PUMP'
  | 'MIXER'
  | 'OTHER'

export type EquipmentStatus = 
  | 'AVAILABLE'
  | 'IN_USE'
  | 'UNDER_MAINTENANCE'
  | 'BROKEN'
  | 'RETIRED'

export type EquipmentCondition = 
  | 'EXCELLENT'
  | 'GOOD'
  | 'FAIR'
  | 'POOR'

export interface Equipment {
  id: string
  name: string
  type: EquipmentType
  model?: string
  serialNumber?: string
  manufacturer?: string
  purchaseDate?: Date
  purchasePrice?: number
  status: EquipmentStatus
  condition: EquipmentCondition
  currentLocation?: string
  latitude?: number
  longitude?: number
  lastMaintenance?: Date
  nextMaintenance?: Date
  maintenanceIntervalDays?: number
  totalHoursUsed: number
  createdAt: Date
  updatedAt: Date
}

export interface CreateEquipmentInput {
  name: string
  type: EquipmentType
  model?: string
  serialNumber?: string
  manufacturer?: string
  purchaseDate?: Date
  purchasePrice?: number
  condition?: EquipmentCondition
  maintenanceIntervalDays?: number
}

// Material
export type MaterialCategory = 
  | 'CONCRETE'
  | 'STEEL'
  | 'WOOD'
  | 'BRICK'
  | 'CEMENT'
  | 'SAND'
  | 'GRAVEL'
  | 'PAINT'
  | 'ELECTRICAL'
  | 'PLUMBING'
  | 'SAFETY'
  | 'TOOLS'
  | 'OTHER'

export interface Material {
  id: string
  name: string
  category: MaterialCategory
  sku?: string
  description?: string
  unit: string
  unitPrice: number
  quantityInStock: number
  reorderLevel: number
  warehouseLocation?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateMaterialInput {
  name: string
  category: MaterialCategory
  sku?: string
  description?: string
  unit: string
  unitPrice: number
  quantityInStock?: number
  reorderLevel?: number
  warehouseLocation?: string
}

// Material Order
export type OrderStatus = 
  | 'PENDING'
  | 'APPROVED'
  | 'ORDERED'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED'

export interface MaterialOrder {
  id: string
  projectId: string
  orderNumber: string
  status: OrderStatus
  priority: Priority
  orderDate: Date
  expectedDelivery?: Date
  actualDelivery?: Date
  vendorName?: string
  vendorContact?: string
  totalAmount: number
  createdAt: Date
  updatedAt: Date
}

export interface CreateMaterialOrderInput {
  projectId: string
  status?: OrderStatus
  priority?: Priority
  expectedDelivery?: Date
  vendorName?: string
  vendorContact?: string
  items: {
    materialId: string
    quantity: number
    unitPrice: number
  }[]
}

// Budget
export type BudgetCategory = 
  | 'LABOR'
  | 'MATERIALS'
  | 'EQUIPMENT'
  | 'SUBCONTRACTORS'
  | 'PERMITS'
  | 'UTILITIES'
  | 'OVERHEAD'
  | 'CONTINGENCY'
  | 'OTHER'

export interface BudgetItem {
  id: string
  projectId: string
  category: BudgetCategory
  description: string
  plannedAmount: number
  actualAmount: number
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateBudgetItemInput {
  projectId: string
  category: BudgetCategory
  description: string
  plannedAmount: number
  notes?: string
}

// Invoice
export type InvoiceStatus = 
  | 'DRAFT'
  | 'SENT'
  | 'PARTIALLY_PAID'
  | 'PAID'
  | 'OVERDUE'
  | 'CANCELLED'

export type PaymentMethod = 
  | 'CASH'
  | 'CHECK'
  | 'BANK_TRANSFER'
  | 'CREDIT_CARD'
  | 'OTHER'

export interface Invoice {
  id: string
  projectId: string
  invoiceNumber: string
  status: InvoiceStatus
  issueDate: Date
  dueDate: Date
  paidDate?: Date
  subtotal: number
  taxRate: number
  taxAmount: number
  totalAmount: number
  amountPaid: number
  billTo?: string
  billToAddress?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateInvoiceInput {
  projectId: string
  status?: InvoiceStatus
  dueDate: Date
  billTo?: string
  billToAddress?: string
  items: {
    description: string
    quantity: number
    unitPrice: number
  }[]
  taxRate?: number
  notes?: string
}

// Issue
export type IssueType = 
  | 'SAFETY_HAZARD'
  | 'QUALITY_ISSUE'
  | 'DELAY'
  | 'COST_OVERRUN'
  | 'RESOURCE_SHORTAGE'
  | 'DESIGN_CHANGE'
  | 'WEATHER'
  | 'OTHER'

export type Severity = 
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'CRITICAL'

export type IssueStatus = 
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED'

export interface Issue {
  id: string
  projectId: string
  type: IssueType
  title: string
  description: string
  severity: Severity
  status: IssueStatus
  reportedBy?: string
  assignedTo?: string
  location?: string
  photoUrls: string[]
  resolvedAt?: Date
  resolution?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateIssueInput {
  projectId: string
  type: IssueType
  title: string
  description: string
  severity?: Severity
  location?: string
  reportedBy?: string
}

// Dashboard Stats
export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  delayedProjects: number
  totalWorkers: number
  activeWorkers: number
  totalEquipment: number
  availableEquipment: number
  totalBudget: number
  totalSpent: number
  pendingIssues: number
  criticalIssues: number
  overdueTasks: number
  upcomingMilestones: number
}

export interface ProjectStats {
  progress: number
  budgetUtilization: number
  scheduleVariance: number
  costVariance: number
  taskCompletionRate: number
  workerUtilization: number
  equipmentUtilization: number
  safetyIncidents: number
}

// Chart Data
export interface ChartDataPoint {
  label: string
  value: number
  [key: string]: any
}

export interface TimeSeriesData {
  date: string
  [key: string]: number | string
}
