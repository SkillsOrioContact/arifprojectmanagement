import { Prisma } from '@prisma/client'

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

export const issueInclude = {
  project: {
    select: {
      id: true,
      name: true,
      code: true,
    },
  },
}

// Prisma query helpers
export const whereStatus = (model: string, status: string) => {
  return {
    status,
  }
}

export const whereDateRange = (field: string, startDate?: Date, endDate?: Date) => {
  const where: any = {}
  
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

export const pagination = (page: number = 1, limit: number = 10) => {
  return {
    skip: (page - 1) * limit,
    take: limit,
  }
}

export const sorting = (sortBy: string = 'createdAt', sortOrder: 'asc' | 'desc' = 'desc') => {
  return {
    [sortBy]: sortOrder,
  }
}

// Validation helpers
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
