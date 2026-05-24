'use client';

import { useState } from 'react';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import useBooking from '../../../booking/hooks/useBooking';
import { Loader2, Check, X } from 'lucide-react';

export default function page() {
  const { bookings, isLoading, updateBookingStatus, isUpdating } = useBooking();
  const [filter, setFilter] = useState<string>('all');
  const t = useTranslations('dashboard.bookings');

  const statusFilters = [
    { labelKey: 'filters.all', value: 'all' },
    { labelKey: 'filters.pending', value: 'PENDING' },
    { labelKey: 'filters.confirmed', value: 'CONFIRMED' },
    { labelKey: 'filters.cancelled', value: 'CANCELLED' },
  ];

  const filtered = filter === 'all'
    ? bookings
    : bookings.filter((b) => b.status === filter);

  const columns = [
    {
      key: 'patient',
      label: t('table.patient'),
      render: (b: any) => (
        <div>
          <p className="font-medium text-foreground">{b.name}</p>
          <p className="text-xs text-muted-foreground">{b.service}</p>
        </div>
      ),
    },
    {
      key: 'date',
      label: t('table.dateTime'),
      render: (b: any) => (
        <span className="text-sm text-muted-foreground">
          {b.booking_date} · {b.time_slot}
        </span>
      ),
    },
    {
      key: 'status',
      label: t('table.status'),
      render: (b: any) => <StatusBadgeWidget status={b.status.toLowerCase()} />,
    },
    {
      key: 'actions',
      label: t('table.actions'),
      render: (b: any) => (
        <div className="flex items-center gap-2">
          {b.status === 'PENDING' && (
            <>
              <button
                onClick={() => updateBookingStatus({ id: b.id, status: 'CONFIRMED' })}
                disabled={isUpdating}
                className="rounded-full p-2 text-emerald-600 hover:bg-emerald-50 transition-colors disabled:opacity-50"
                title="موافقة"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                onClick={() => updateBookingStatus({ id: b.id, status: 'CANCELLED' })}
                disabled={isUpdating}
                className="rounded-full p-2 text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-50"
                title="إلغاء"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {statusFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
              filter === f.value
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-muted-foreground hover:bg-accent',
            )}
          >
            {t(f.labelKey)}
          </button>
        ))}
        <span className="ml-auto text-sm text-muted-foreground">
          {t('count', { count: filtered.length })}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(b) => b.id}
        emptyMessage={t('empty')}
      />
    </div>
  );
}