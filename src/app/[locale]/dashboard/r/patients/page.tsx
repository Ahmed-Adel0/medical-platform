'use client';

import { DataTable } from '@/components/dashboard/widgets/DataTable';
import { Users, UserCheck, UserX } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import usePatient from './hooks/usePatient';

function calcAge(dob: string) {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export default function PatientsPage() {
  const t = useTranslations('dashboard.patients');
  const locale = useLocale();
  const { patients, isLoading } = usePatient();

  // إحصائيات من البيانات الحقيقية
  const activePatients = patients.filter(
    (p: any) => p.status === 'ACTIVE',
  ).length;
  const suspendedPatients = patients.filter(
    (p: any) => p.status === 'SUSPENDED',
  ).length;

  const columns = [
    {
      key: 'username',
      label: t('table.patient'),
      render: (p: any) => (
        <div className="flex items-center gap-3">
          {p.imgUrl ? (
            <img
              src={p.imgUrl}
              alt={p.fullName || p.username}
              className="h-9 w-9 rounded-full object-cover"
            />
          ) : (
            <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold">
              {(p.fullName || p.username)?.slice(0, 1).toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-foreground text-sm font-medium">{p.fullName || p.username}</p>
            <p className="text-muted-foreground text-xs">{p.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: t('table.phone'),
      render: (p: any) => (
        <span className="text-muted-foreground text-sm">
          {p.patientProfile?.phone ?? '—'}
        </span>
      ),
    },
    {
      key: 'age',
      label: t('table.ageGender'),
      render: (p: any) => {
        const dob = p.patientProfile?.dateOfBirth;
        const age = dob ? calcAge(dob) : null;
        const yearsText = locale === 'ar' ? 'سنة' : 'yrs';
        return (
          <span className="text-muted-foreground text-sm">
            {age !== null ? `${age} ${yearsText}` : '—'}
          </span>
        );
      },
    },
    {
      key: 'status',
      label: 'الحالة',
      render: (p: any) => {
        const styles: Record<string, string> = {
          ACTIVE:
            'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800/40',
          SUSPENDED:
            'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800/40',
          PENDING:
            'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800/40',
        };
        const labels: Record<string, string> = {
          ACTIVE: 'نشط',
          SUSPENDED: 'موقوف',
          PENDING: 'معلق',
        };
        return (
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[p.status] ?? ''}`}
          >
            {labels[p.status] ?? p.status}
          </span>
        );
      },
    },
    {
      key: 'createdAt',
      label: t('table.joined'),
      render: (p: any) => (
        <span className="text-muted-foreground text-sm">
          {new Date(p.createdAt).toLocaleDateString(
            locale === 'ar' ? 'ar-EG' : 'en-US',
          )}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          icon={<Users className="text-primary h-5 w-5" />}
          label="إجمالي المرضى"
          value={patients.length}
        />
        <SummaryCard
          icon={<UserCheck className="h-5 w-5 text-green-600" />}
          label="المرضى النشطين"
          value={activePatients}
        />
        <SummaryCard
          icon={<UserX className="h-5 w-5 text-red-500" />}
          label="الحسابات الموقوفة"
          value={suspendedPatients}
        />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={patients}
        keyExtractor={(p: any) => p.id}
        emptyMessage={t('empty')}
      />
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="border-border bg-card flex items-center gap-4 rounded-xl border p-4">
      <div className="bg-secondary flex h-10 w-10 items-center justify-center rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-foreground text-2xl font-bold">{value}</p>
        <p className="text-muted-foreground text-xs">{label}</p>
      </div>
    </div>
  );
}
