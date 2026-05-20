'use client';

import { Users, CalendarDays, DollarSign, Sparkles } from 'lucide-react';
import { StatCardWidget } from '@/components/dashboard/widgets/StatCardWidget';
import {
  SimpleBarChart,
  SimpleLineChart,
} from '@/components/dashboard/widgets/Charts';
import {
  mockDashboardStats,
  mockBookings,
  mockDoctors,
  mockClinics,
} from '@/lib/mock/dashboard.mock';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import type { StatCard } from '@/types/dashboard';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export default function DashboardPage() {
  const t = useTranslations('dashboard.overview');
  const tBookings = useTranslations('dashboard.bookings');
  const tNames = useTranslations('dashboard.data.names');
  const tServices = useTranslations('dashboard.data.services');
  const tMonths = useTranslations('dashboard.data.months');

  const recentBookings = mockBookings.slice(0, 5);

  const topService = tServices.has('s1.name')
    ? tServices('s1.name')
    : mockDashboardStats.mostRequestedService;

  const statsCards: { card: StatCard; icon: React.ReactNode }[] = [
    {
      card: {
        id: 'patients',
        label: t('totalPatients'),
        value: mockDashboardStats.totalPatients.toLocaleString(),
        change: 12,
        trend: 'up',
        icon: 'users',
        color: 'blue',
      },
      icon: <Users className="h-5 w-5" />,
    },
    {
      card: {
        id: 'bookings',
        label: t('todayBookings'),
        value: mockDashboardStats.todayBookings,
        change: 8,
        trend: 'up',
        icon: 'calendar',
        color: 'green',
      },
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      card: {
        id: 'doctors',
        label: t.has?.('doctorsCount') ? t('doctorsCount') : 'Doctors',
        value: mockDoctors.length,
        change: 0,
        trend: 'neutral',
        icon: 'users',
        color: 'indigo',
      },
      icon: <Users className="h-5 w-5" />,
    },
    {
      card: {
        id: 'departments',
        label: t.has?.('departmentsCount')
          ? t('departmentsCount')
          : 'Departments',
        value: mockClinics.length,
        change: 0,
        trend: 'neutral',
        icon: 'building',
        color: 'teal',
      },
      icon: <Sparkles className="h-5 w-5" />,
    },
  ];

  const bookingsChartData = mockDashboardStats.bookingsChart.map((item) => ({
    ...item,
    label: tMonths.has(item.label) ? tMonths(item.label) : item.label,
  }));

  const doctorsChartData = mockDashboardStats.doctorsChart.map((item) => ({
    ...item,
    label: tNames.has(item.label) ? tNames(item.label) : item.label,
  }));

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsCards.map((item) => (
          <StatCardWidget
            key={item.card.id}
            card={item.card}
            icon={item.icon}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SimpleLineChart data={bookingsChartData} title={t('bookingsChart')} />
        <SimpleBarChart
          data={doctorsChartData}
          title={t('doctorsChart')}
          color="var(--color-primary)"
        />
      </div>

      {/* Recent Bookings */}
      <div className="bg-card border-border rounded-xl border">
        <div className="border-border flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-foreground text-sm font-semibold">
            {t('recentBookings')}
          </h2>
          <Link
            href="/dashboard/bookings"
            className="text-primary text-xs font-medium hover:underline"
          >
            {t('viewAll')}
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-border bg-muted/40 border-b">
                <th className="text-muted-foreground px-5 py-3 text-left text-xs font-semibold tracking-wider uppercase rtl:text-right">
                  {tBookings('table.patient')}
                </th>
                <th className="text-muted-foreground px-5 py-3 text-left text-xs font-semibold tracking-wider uppercase rtl:text-right">
                  {tBookings('table.doctor')}
                </th>
                <th className="text-muted-foreground px-5 py-3 text-left text-xs font-semibold tracking-wider uppercase rtl:text-right">
                  {tBookings('table.dateTime')}
                </th>
                <th className="text-muted-foreground px-5 py-3 text-left text-xs font-semibold tracking-wider uppercase rtl:text-right">
                  {tBookings('table.status')}
                </th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => {
                const patientName = tNames.has(b.patientName)
                  ? tNames(b.patientName)
                  : b.patientName;
                const doctorName = tNames.has(b.doctorName)
                  ? tNames(b.doctorName)
                  : b.doctorName;
                return (
                  <tr
                    key={b.id}
                    className="border-border hover:bg-muted/30 border-b transition-colors last:border-0"
                  >
                    <td className="text-foreground px-5 py-3 font-medium">
                      {patientName}
                    </td>
                    <td className="text-muted-foreground px-5 py-3">
                      {doctorName}
                    </td>
                    <td className="text-muted-foreground px-5 py-3">
                      {b.date} · {b.time}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadgeWidget status={b.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
