'use client';

import { useState } from 'react';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import useBooking from '@/app/[locale]/(main)/booking/hooks/useBooking';
import { Loader2, Check, X } from 'lucide-react';

export default function page() {
  const { bookings, isLoading, updateBookingStatus, isUpdating, doctors } = useBooking();
  const [filter, setFilter] = useState<string>('all');
  const t = useTranslations('dashboard.bookings');

  const statusFilters = [
    { labelKey: 'filters.all', value: 'all' },
    { labelKey: 'filters.pending', value: 'PENDING' },
    { labelKey: 'filters.confirmed', value: 'CONFIRMED' },
    { labelKey: 'filters.cancelled', value: 'CANCELLED' },
  ];

  const getDoctorName = (doctorId: string) => {
    const doc = doctors.find((d: any) => d.id === doctorId);
    return doc ? (doc.fullName || doc.username) : '—';
  };

  const filtered = filter === 'all'
    ? bookings
    : bookings.filter((b) => b.status?.toUpperCase() === filter.toUpperCase());

  const columns = [
    {
      key: 'index',
      label: '#',
      render: (b: any) => {
        const idx = filtered.indexOf(b);
        return <span className="text-muted-foreground text-xs">{idx !== -1 ? idx + 1 : '—'}</span>;
      },
    },
    {
      key: 'patient',
      label: t('table.patient'),
      render: (b: any) => (
        <span className="font-medium text-foreground">{b.name || '—'}</span>
      ),
    },
    {
      key: 'doctor',
      label: t('table.doctor'),
      render: (b: any) => (
        <span className="font-medium text-foreground">{getDoctorName(b.doctor_id)}</span>
      ),
    },
    {
      key: 'phone',
      label: 'رقم الهاتف',
      render: (b: any) => (
        <span className="text-muted-foreground" dir="ltr">{b.phone || '—'}</span>
      ),
    },
    {
      key: 'service',
      label: 'الخدمة',
      render: (b: any) => (
        <span className="text-muted-foreground">{b.service || '—'}</span>
      ),
    },
    {
      key: 'date',
      label: t('table.dateTime'),
      render: (b: any) => (
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          {b.booking_date || b.appointmentDate} · {b.time_slot}
        </span>
      ),
    },
    {
      key: 'status',
      label: t('table.status'),
      render: (b: any) => <StatusBadgeWidget status={(b.status || 'PENDING').toLowerCase()} />,
    },
    {
      key: 'actions',
      label: 'إجراء',
      render: (b: any) => (
        <div className="flex items-center gap-2">
          {b.status?.toUpperCase() === 'PENDING' && (
            <>
              <button
                onClick={() => updateBookingStatus({ id: b.id, status: 'CONFIRMED' })}
                disabled={isUpdating}
                className="flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200"
                title="تأكيد"
              >
                <Check className="h-3 w-3" />
                تأكيد
              </button>
              <button
                onClick={() => updateBookingStatus({ id: b.id, status: 'CANCELLED' })}
                disabled={isUpdating}
                className="flex items-center gap-1 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors border border-red-200"
                title="إلغاء"
              >
                <X className="h-3 w-3" />
                إلغاء
              </button>
            </>
          )}
          {b.status?.toUpperCase() === 'CONFIRMED' && (
            <button
              onClick={() => updateBookingStatus({ id: b.id, status: 'CANCELLED' })}
              disabled={isUpdating}
              className="flex items-center gap-1 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors border border-red-200"
              title="إلغاء"
            >
              <X className="h-3 w-3" />
              إلغاء
            </button>
          )}
          {(b.status?.toUpperCase() === 'CANCELLED' || b.status?.toUpperCase() === 'COMPLETED') && (
            <span className="text-xs text-muted-foreground">—</span>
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