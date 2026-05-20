'use client';

import { mockPatients } from '@/lib/mock/dashboard.mock';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import type { Patient } from '@/types/dashboard';
import { Users, UserCheck, Calendar } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

function calcAge(dob: string) {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export default function PatientsPage() {
  const t = useTranslations('dashboard.patients');
  const locale = useLocale();
  const totalBookings = mockPatients.reduce((s, p) => s + p.totalBookings, 0);

  const columns = [
    {
      key: 'name',
      label: t('table.patient'),
      render: (p: Patient) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
            {p.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">{p.name}</p>
            <p className="text-xs text-muted-foreground">{p.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: t('table.phone'),
      render: (p: Patient) => <span className="text-sm text-muted-foreground">{p.phone}</span>,
    },
    {
      key: 'age',
      label: t('table.ageGender'),
      render: (p: Patient) => {
        const age = calcAge(p.dateOfBirth);
        const genderText = p.gender === 'male' 
          ? (locale === 'ar' ? 'ذكر' : 'Male') 
          : (locale === 'ar' ? 'أنثى' : 'Female');
        const yearsText = locale === 'ar' ? 'سنة' : 'yrs';
        return (
          <span className="text-sm text-muted-foreground">
            {age} {yearsText} · {genderText}
          </span>
        );
      },
    },
    {
      key: 'totalBookings',
      label: t('table.bookings'),
      render: (p: Patient) => (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
          {p.totalBookings}
        </span>
      ),
    },
    {
      key: 'lastVisit',
      label: t('table.lastVisit'),
      render: (p: Patient) => (
        <span className="text-sm text-muted-foreground">
          {p.lastVisit ?? 'N/A'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: t('table.joined'),
      render: (p: Patient) => (
        <span className="text-sm text-muted-foreground">{p.createdAt}</span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          icon={<Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
          label={t('totalPatients')}
          value={mockPatients.length}
          bg="bg-blue-50 dark:bg-blue-950/40"
        />
        <SummaryCard
          icon={<UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
          label={t('returningPatients')}
          value={mockPatients.filter((p) => p.totalBookings > 1).length}
          bg="bg-emerald-50 dark:bg-emerald-950/40"
        />
        <SummaryCard
          icon={<Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
          label={t('totalBookings')}
          value={totalBookings}
          bg="bg-amber-50 dark:bg-amber-950/40"
        />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={mockPatients}
        keyExtractor={(p) => p.id}
        emptyMessage={t('empty')}
      />
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  bg: string;
}) {
  return (
    <div className={`rounded-xl border border-border p-4 flex items-center gap-4 ${bg}`}>
      <div className="w-10 h-10 rounded-lg bg-white/60 dark:bg-white/10 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
