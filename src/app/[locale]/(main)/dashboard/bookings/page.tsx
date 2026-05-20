'use client';

import { useState, useEffect } from 'react';
import { mockBookings, mockDoctors } from '@/lib/mock/dashboard.mock';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import type { Booking, StatusBadge } from '@/types/dashboard';
import { Check, X, Clock, CheckCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [filter, setFilter] = useState<StatusBadge | 'all'>('all');
  const t = useTranslations('dashboard.bookings');

  const statusFilters: { labelKey: string; value: StatusBadge | 'all' }[] = [
    { labelKey: 'filters.all', value: 'all' },
    { labelKey: 'filters.pending', value: 'pending' },
    { labelKey: 'filters.confirmed', value: 'confirmed' },
    { labelKey: 'filters.completed', value: 'completed' },
    { labelKey: 'filters.cancelled', value: 'cancelled' },
  ];

  const filtered =
    filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const updateStatus = (id: string, status: StatusBadge) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b)),
    );
  };

  const tNames = useTranslations('dashboard.data.names');
  const tClinics = useTranslations('dashboard.data.clinics');
  const tServices = useTranslations('dashboard.data.services');
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-primary/40');
      setTimeout(() => el.classList.remove('ring-2', 'ring-primary/40'), 3000);
    }
  }, [searchParams]);

  const columns = [
    {
      key: 'patient',
      label: t('table.patient'),
      render: (b: Booking) => {
        const patientName = b.patientName;
        const serviceName = b.serviceName;
        return (
          <div>
            <p className="text-foreground font-medium">{patientName}</p>
            <p className="text-muted-foreground text-xs">{serviceName}</p>
          </div>
        );
      },
    },
    {
      key: 'doctor',
      label: t('table.doctor'),
      render: (b: Booking) => {
        const doctorName = b.doctorName;
        const clinicName = b.clinicName;
        const doctor = mockDoctors.find((d) => d.id === b.doctorId);
        const avatar = doctor?.avatar ?? null;

        const initials = doctorName
          .split(' ')
          .map((n) => n[0])
          .slice(0, 2)
          .join('');

        return (
          <div className="flex items-center gap-3">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt={doctorName}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold">
                {initials}
              </div>
            )}
            <div>
              <p className="text-foreground">{doctorName}</p>
              <p className="text-muted-foreground text-xs">{clinicName}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'date',
      label: t('table.dateTime'),
      render: (b: Booking) => (
        <span className="text-muted-foreground text-sm">
          {b.date} · {b.time}
        </span>
      ),
    },
    {
      key: 'status',
      label: t('table.status'),
      render: (b: Booking) => <StatusBadgeWidget status={b.status} />,
    },
    {
      key: 'actions',
      label: t('table.actions'),
      render: (b: Booking) => (
        <div className="flex items-center gap-1.5">
          {b.status === 'pending' && (
            <ActionButton
              onClick={() => updateStatus(b.id, 'confirmed')}
              color="blue"
              icon={<Check className="h-3.5 w-3.5" />}
              label={t('actions.confirm')}
            />
          )}
          {(b.status === 'pending' || b.status === 'confirmed') && (
            <ActionButton
              onClick={() => updateStatus(b.id, 'rescheduled')}
              color="amber"
              icon={<Clock className="h-3.5 w-3.5" />}
              label={t('actions.reschedule')}
            />
          )}
          {b.status === 'confirmed' && (
            <ActionButton
              onClick={() => updateStatus(b.id, 'completed')}
              color="green"
              icon={<CheckCheck className="h-3.5 w-3.5" />}
              label={t('actions.complete')}
            />
          )}
          {b.status !== 'cancelled' && b.status !== 'completed' && (
            <ActionButton
              onClick={() => updateStatus(b.id, 'cancelled')}
              color="red"
              icon={<X className="h-3.5 w-3.5" />}
              label={t('actions.cancel')}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {statusFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
              filter === f.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border-border text-muted-foreground hover:bg-accent border',
            )}
          >
            {t(f.labelKey)}
          </button>
        ))}
        <span className="text-muted-foreground mr-auto ml-auto text-sm sm:mr-0 sm:ml-auto">
          {t('count', { count: filtered.length })}
        </span>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(b) => b.id}
        emptyMessage={t('empty')}
      />
    </div>
  );
}

function ActionButton({
  onClick,
  color,
  icon,
  label,
}: {
  onClick: () => void;
  color: 'blue' | 'green' | 'amber' | 'red';
  icon: React.ReactNode;
  label: string;
}) {
  const colorClass = {
    blue: 'bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
    green:
      'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400',
    amber:
      'bg-amber-50 text-amber-600 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400',
    red: 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-400',
  }[color];

  return (
    <button
      onClick={onClick}
      title={label}
      className={cn(
        'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
        colorClass,
      )}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
