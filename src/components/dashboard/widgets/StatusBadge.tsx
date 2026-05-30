import { cn } from '@/lib/utils';
import type { StatusBadge, ReviewStatus } from '@/types/dashboard';
import { useTranslations } from 'next-intl';

type AllStatuses = StatusBadge | ReviewStatus | 'approved' | 'rejected' | 'active' | 'inactive';

const statusConfig: Record<AllStatuses, { labelKey: string; className: string }> = {
  pending: {
    labelKey: 'pending',
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  },
  confirmed: {
    labelKey: 'confirmed',
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  },
  completed: {
    labelKey: 'completed',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  cancelled: {
    labelKey: 'cancelled',
    className: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
  },
  rescheduled: {
    labelKey: 'rescheduled',
    className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
  },
  approved: {
    labelKey: 'approved',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  rejected: {
    labelKey: 'rejected',
    className: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
  },
  PENDING: {
    labelKey: 'pending',
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  },
  APPROVED: {
    labelKey: 'approved',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  REJECTED: {
    labelKey: 'rejected',
    className: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
  },
  active: {
    labelKey: 'active',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  },
  inactive: {
    labelKey: 'inactive',
    className: 'bg-muted text-muted-foreground',
  },
};

interface StatusBadgeProps {
  status: AllStatuses;
  className?: string;
}

export function StatusBadgeWidget({ status, className }: StatusBadgeProps) {
  const t = useTranslations('dashboard.status');
  const config = statusConfig[status] ?? { labelKey: status, className: 'bg-muted text-muted-foreground' };

  const label = t.has(config.labelKey) ? t(config.labelKey) : config.labelKey;

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      {label}
    </span>
  );
}
