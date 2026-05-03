/**
 * Utility Functions
 * 
 * Common helper functions for formatting, validation, and UI operations
 * in the Construction Management System.
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// ============================================================================
// CSS Class Utilities
// ============================================================================

/**
 * Merges Tailwind CSS classes with clsx for conditional class names
 * @param inputs - Array of class values to merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ============================================================================
// Formatting Functions
// ============================================================================

/**
 * Formats a date to a human-readable string (e.g., "Jan 15, 2024")
 * @param date - Date or ISO string to format
 */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

/**
 * Formats a number as USD currency
 * @param amount - Amount to format
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Formats a number as a percentage
 * @param value - Percentage value (0-100)
 */
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(value / 100)
}

/**
 * Calculates progress percentage
 * @param current - Current value
 * @param total - Total value
 */
export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0
  return Math.round((current / total) * 100)
}

// ============================================================================
// UI Helper Functions - Status and priority color mappings
// ============================================================================

/**
 * Returns Tailwind CSS classes for status badges based on status value
 * @param status - Status string (e.g., 'IN_PROGRESS', 'COMPLETED')
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    // Project Status
    PLANNING: 'bg-gray-100 text-gray-800',
    BIDDING: 'bg-blue-100 text-blue-800',
    APPROVED: 'bg-green-100 text-green-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    ON_HOLD: 'bg-yellow-100 text-yellow-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    
    // Task Status
    TODO: 'bg-gray-100 text-gray-800',
    REVIEW: 'bg-purple-100 text-purple-800',
    BLOCKED: 'bg-red-100 text-red-800',
    
    // Priority
    LOW: 'bg-blue-100 text-blue-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    HIGH: 'bg-orange-100 text-orange-800',
    CRITICAL: 'bg-red-100 text-red-800',
    
    // Equipment Status
    AVAILABLE: 'bg-green-100 text-green-800',
    IN_USE: 'bg-blue-100 text-blue-800',
    UNDER_MAINTENANCE: 'bg-yellow-100 text-yellow-800',
    BROKEN: 'bg-red-100 text-red-800',
    RETIRED: 'bg-gray-100 text-gray-800',
    
    // Order Status
    PENDING: 'bg-yellow-100 text-yellow-800',
    ORDERED: 'bg-blue-100 text-blue-800',
    IN_TRANSIT: 'bg-purple-100 text-purple-800',
    DELIVERED: 'bg-green-100 text-green-800',
    
    // Invoice Status
    DRAFT: 'bg-gray-100 text-gray-800',
    SENT: 'bg-blue-100 text-blue-800',
    PARTIALLY_PAID: 'bg-yellow-100 text-yellow-800',
    PAID: 'bg-green-100 text-green-800',
    OVERDUE: 'bg-red-100 text-red-800',
    
    // Issue Status
    OPEN: 'bg-red-100 text-red-800',
    RESOLVED: 'bg-green-100 text-green-800',
    CLOSED: 'bg-gray-100 text-gray-800',
    
    // Severity
    severity_LOW: 'bg-blue-100 text-blue-800',
    severity_MEDIUM: 'bg-yellow-100 text-yellow-800',
    severity_HIGH: 'bg-orange-100 text-orange-800',
    severity_CRITICAL: 'bg-red-100 text-red-800',
  }
  
  return colors[status] || 'bg-gray-100 text-gray-800'
}

/**
 * Returns Tailwind CSS text color classes for priority
 * @param priority - Priority string (e.g., 'HIGH', 'CRITICAL')
 */
export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    LOW: 'text-blue-600',
    MEDIUM: 'text-yellow-600',
    HIGH: 'text-orange-600',
    CRITICAL: 'text-red-600',
  }
  
  return colors[priority] || 'text-gray-600'
}

// ============================================================================
// String Utilities
// ============================================================================

/**
 * Truncates a string to specified length with ellipsis
 * @param str - String to truncate
 * @param length - Maximum length
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

// ============================================================================
// ID Generation Utilities
// ============================================================================

/**
 * Generates a unique project code in format PROJ-YYYY-XXX
 */
export function generateProjectCode(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 900) + 100
  return `PROJ-${year}-${random}`
}

/**
 * Generates a unique order number in format ORD-YYYYMM-XXXX
 */
export function generateOrderNumber(): string {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const random = Math.floor(Math.random() * 9000) + 1000
  return `ORD-${year}${month}-${random}`
}

/**
 * Generates a unique invoice number in format INV-YYYYMM-XXXX
 */
export function generateInvoiceNumber(): string {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const random = Math.floor(Math.random() * 9000) + 1000
  return `INV-${year}${month}-${random}`
}
