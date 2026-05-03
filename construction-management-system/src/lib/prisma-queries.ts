/**
 * Prisma Query Helpers
 * 
 * This module provides reusable query configurations, helpers, and validation
 * for database operations in the Construction Management System.
 */

import { Prisma } from '@prisma/client'

// ============================================================================
// Include Configurations - For eager loading related data
// ============================================================================

/** Project include configuration with manager and relation counts */
export const projectInclude = {
  manager: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
  _count: {
    select: {
      tasks: true,
      workers: true,
      milestones: true,
      issues: true,
    },
  },
}

/** Task include configuration with assignments and relation counts */
export const taskInclude = {
  assignedTo: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
  createdBy: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
  phase: {
    select: {
      id: true,
      name: true,
    },
  },
  subtasks: {
    select: {
      id: true,
      title: true,
      completed: true,
    },
  },
  _count: {
    select: {
      comments: true,
      attachments: true,
    },
  },
}

/** Worker include configuration with project assignments and counts */
export const workerInclude = {
  projectAssignments: {
    include: {
      project: {
        select: {
          id: true,
          name: true,
          code: true,
        },
      },
    },
  },
  _count: {
    select: {
      timeEntries: true,
      trainings: true,
    },
  },
}

/** Equipment include configuration with assignments and recent maintenance logs */
export const equipmentInclude = {
  assignments: {
    include: {
      project: {
        select: {
          id: true,
          name: true,
          code: true,
        },
      },
    },
  },
  maintenanceLogs: {
    orderBy: {
      performedAt: 'desc',
    },
    take: 5,
  },
}

/** Material include configuration with orders and recent inventory logs */
export const materialInclude = {
  orders: {
    include: {
      order: {
        select: {
          id: true,
          orderNumber: true,
          status: true,
        },
      },
    },
  },
  inventoryLogs: {
    orderBy: {
      createdAt: 'desc',
    },
    take: 10,
  },
}

/** Invoice include configuration with items, payments, and project info */
export const invoiceInclude = {
  items: true,
  payments: {
    orderBy: {
      paymentDate: 'desc',
    },
  },
  project: {
    select: {
      id: true,
      name: true,
      code: true,
    },
  },
}

/** Issue include configuration with project info */
export const issueInclude = {
  project: {
    select: {
      id: true,
      name: true,
      code: true,
    },
  },
}

// ============================================================================
// Query Helper Functions - For building dynamic queries
// ============================================================================

/**
 * Creates a status filter for Prisma queries
 * @param model - The model name (unused, kept for API compatibility)
 * @param status - The status value to filter by
 */
export const whereStatus = (model: string, status: string) => ({
  status,
})

/**
 * Creates a date range filter for Prisma queries
 * @param field - The field name to filter on
 * @param startDate - Optional start date (inclusive)
 * @param endDate - Optional end date (inclusive)
 */
export const whereDateRange = (field: string, startDate?: Date, endDate?: Date) => {
  const where: Record<string, any> = {}
  
  if (startDate && endDate) {
    where[field] = {
      gte: startDate,
      lte: endDate,
    }
  } else if (startDate) {
    where[field] = { gte: startDate }
  } else if (endDate) {
    where[field] = { lte: endDate }
  }
  
  return where
}

/**
 * Creates pagination parameters for Prisma queries
 * @param page - Current page number (1-indexed)
 * @param limit - Number of items per page
 */
export const pagination = (page: number = 1, limit: number = 10) => ({
  skip: (page - 1) * limit,
  take: limit,
})

/**
 * Creates sorting parameters for Prisma queries
 * @param sortBy - Field to sort by
 * @param sortOrder - Sort direction ('asc' or 'desc')
 */
export const sorting = (sortBy: string = 'createdAt', sortOrder: 'asc' | 'desc' = 'desc') => ({
  [sortBy]: sortOrder,
})

// ============================================================================
// Validation Helpers - Enum values from Prisma schema
// ============================================================================

export const validProjectStatuses = Prisma.EnumProjectStatus._values
export const validTaskStatuses = Prisma.EnumTaskStatus._values
export const validPriorities = Prisma.EnumPriority._values
export const validWorkerStatuses = Prisma.EnumWorkerStatus._values
export const validSkillLevels = Prisma.EnumSkillLevel._values
export const validEquipmentStatuses = Prisma.EnumEquipmentStatus._values
export const validEquipmentTypes = Prisma.EnumEquipmentType._values
export const validMaterialCategories = Prisma.EnumMaterialCategory._values
export const validOrderStatuses = Prisma.EnumOrderStatus._values
export const validBudgetCategories = Prisma.EnumBudgetCategory._values
export const validInvoiceStatuses = Prisma.EnumInvoiceStatus._values
export const validIssueTypes = Prisma.EnumIssueType._values
export const validSeverities = Prisma.EnumSeverity._values
export const validIssueStatuses = Prisma.EnumIssueStatus._values
export const validRoles = Prisma.EnumRole._values
