import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StatCard } from '@/types/dashboard';

const colorMap = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    icon: 'bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400',
    value: 'text-blue-700 dark:text-blue-300',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    icon: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400',
    value: 'text-emerald-700 dark:text-emerald-300',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    icon: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400',
    value: 'text-amber-700 dark:text-amber-300',
  },
  rose: {
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    icon: 'bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-400',
    value: 'text-rose-700 dark:text-rose-300',
  },
  indigo: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    icon: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400',
    value: 'text-indigo-700 dark:text-indigo-300',
  },
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-950/40',
    icon: 'bg-teal-100 dark:bg-teal-900/60 text-teal-600 dark:text-teal-400',
    value: 'text-teal-700 dark:text-teal-300',
  },
};

const iconMap: Record<string, React.ReactNode> = {};

interface StatCardProps {
  card: StatCard;
  icon: React.ReactNode;
}

export function StatCardWidget({ card, icon }: StatCardProps) {
  const colors = colorMap[card.color];

  const TrendIcon =
    card.trend === 'up'
      ? TrendingUp
      : card.trend === 'down'
        ? TrendingDown
        : Minus;

  const trendColor =
    card.trend === 'up'
      ? 'text-emerald-600 dark:text-emerald-400'
      : card.trend === 'down'
        ? 'text-rose-500 dark:text-rose-400'
        : 'text-muted-foreground';

  return (
    <div
      className={cn(
        'border-border bg-card group rounded-xl border p-5 transition-all duration-200 hover:shadow-md',
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <div
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-lg',
            colors.icon,
          )}
        >
          {icon}
        </div>
        <div
          className={cn(
            'flex items-center gap-1 text-xs font-medium',
            trendColor,
          )}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          <span>{Math.abs(card.change)}%</span>
        </div>
      </div>

      <p className="text-muted-foreground mb-1 text-sm">{card.label}</p>
      <p className={cn('text-2xl font-bold tracking-tight', colors.value)}>
        {card.value}
      </p>
    </div>
  );
}
