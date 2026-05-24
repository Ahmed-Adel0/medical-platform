'use client';

import { mockPatients } from '@/lib/mock/dashboard.mock';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import type { Patient } from '@/types/dashboard';
import { Users, UserCheck, Calendar } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import usePatient from './hooks/usePatient';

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
      key: 'username',
      label: t('table.patient'),
      render: (p: any) => (
        <div className="flex items-center gap-3">
          {p.imgUrl ? (
            <img src={p.imgUrl} alt={p.username} className="w-9 h-9 rounded-full object-cover" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
              {p.username?.split(' ').map((n: string) => n[0]).join('').slice(0, 1).toUpperCase()}
            </div>
          )}
          <div>
            <p className="font-medium text-foreground text-sm">{p.username}</p>
            <p className="text-xs text-muted-foreground">{p.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: t('table.phone'),
      render: (p: any) => (
        <span className="text-sm text-muted-foreground">
          {p.patientProfile?.phone ?? 'N/A'}
        </span>
      ),
    },
    {
      key: 'age',
      label: t('table.ageGender'),
      render: (p: any) => {
        // التأكد من وجود تاريخ ميلاد قبل حساب العمر
        const dob = p.patientProfile?.dateOfBirth;
        const age = dob ? calcAge(dob) : '-';

        // ملاحظة: جدولك الحالي لا يحتوي على gender، إذا أضفته لاحقاً سيظهر هنا
        const genderText = '';
        const yearsText = locale === 'ar' ? 'سنة' : 'yrs';

        return (
          <span className="text-sm text-muted-foreground">
            {age !== '-' ? `${age} ${yearsText}` : '-'}
          </span>
        );
      },
    },
    {
      key: 'totalBookings',
      label: t('table.bookings'),
      render: (p: any) => (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
          {/* حالياً لا يوجد حقل bookings في الداتا، سنضع 0 مؤقتاً */}
          {0}
        </span>
      ),
    },
    {
      key: 'lastVisit',
      label: t('table.lastVisit'),
      render: () => <span className="text-sm text-muted-foreground">N/A</span>,
    },
    {
      key: 'createdAt',
      label: t('table.joined'),
      render: (p: any) => (
        <span className="text-sm text-muted-foreground">
          {new Date(p.createdAt).toLocaleDateString()}
        </span>
      ),
    },
  ];

  const { patients } = usePatient()

  return (
    <div className="space-y-5">
      {/* Table */}
      <DataTable
        columns={columns}
        data={patients}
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
