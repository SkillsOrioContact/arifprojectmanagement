import { cn } from "@/lib/utils";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
  };

  return (
    <span className={cn(
      'inline-flex items-center rounded-full font-medium',
      variants[variant],
      sizes[size],
      className
    )}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const statusMap: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
    // Project Status
    PLANNING: { label: 'Planning', variant: 'default' },
    BIDDING: { label: 'Bidding', variant: 'info' },
    APPROVED: { label: 'Approved', variant: 'success' },
    IN_PROGRESS: { label: 'In Progress', variant: 'info' },
    ON_HOLD: { label: 'On Hold', variant: 'warning' },
    COMPLETED: { label: 'Completed', variant: 'success' },
    CANCELLED: { label: 'Cancelled', variant: 'danger' },
    
    // Task Status
    TODO: { label: 'To Do', variant: 'default' },
    IN_PROGRESS: { label: 'In Progress', variant: 'info' },
    REVIEW: { label: 'Review', variant: 'info' },
    BLOCKED: { label: 'Blocked', variant: 'danger' },
    
    // Priority
    LOW: { label: 'Low', variant: 'default' },
    MEDIUM: { label: 'Medium', variant: 'warning' },
    HIGH: { label: 'High', variant: 'danger' },
    CRITICAL: { label: 'Critical', variant: 'danger' },
    
    // Equipment Status
    AVAILABLE: { label: 'Available', variant: 'success' },
    IN_USE: { label: 'In Use', variant: 'info' },
    UNDER_MAINTENANCE: { label: 'Maintenance', variant: 'warning' },
    BROKEN: { label: 'Broken', variant: 'danger' },
    RETIRED: { label: 'Retired', variant: 'default' },
    
    // Order Status
    PENDING: { label: 'Pending', variant: 'warning' },
    ORDERED: { label: 'Ordered', variant: 'info' },
    IN_TRANSIT: { label: 'In Transit', variant: 'info' },
    DELIVERED: { label: 'Delivered', variant: 'success' },
    
    // Invoice Status
    DRAFT: { label: 'Draft', variant: 'default' },
    SENT: { label: 'Sent', variant: 'info' },
    PARTIALLY_PAID: { label: 'Partially Paid', variant: 'warning' },
    PAID: { label: 'Paid', variant: 'success' },
    OVERDUE: { label: 'Overdue', variant: 'danger' },
  };

  const config = statusMap[status] || { label: status, variant: 'default' as const };

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
