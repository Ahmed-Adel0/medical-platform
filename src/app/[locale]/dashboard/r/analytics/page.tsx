'use client';

import { mockAnalytics } from '@/lib/mock/dashboard.mock';
import {
  SimpleLineChart,
  SimpleBarChart,
} from '@/components/dashboard/widgets/Charts';
import { TrendingUp, DollarSign, CalendarCheck } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

export default function AnalyticsPage() {
  const { conversionChart, trafficChart, bookingsChart, topClinics } =
    mockAnalytics;
  const totalRevenue = topClinics.reduce((s, c) => s + c.revenue, 0);
  const maxRevenue = Math.max(...topClinics.map((c) => c.revenue));

  const t = useTranslations('dashboard.analytics');
  const locale = useLocale();

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <KpiCard
          icon={
            <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          }
          label={t('conversion')}
          value={`${conversionChart[conversionChart.length - 1].value}%`}
          bg="bg-blue-50 dark:bg-blue-950/40"
        />
        <KpiCard
          icon={
            <CalendarCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          }
          label={t('totalBookings')}
          value={bookingsChart.reduce((s, d) => s + d.value, 0)}
          bg="bg-emerald-50 dark:bg-emerald-950/40"
        />
        {/* totalRevenue KPI removed as requested */}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SimpleLineChart
          data={trafficChart}
          title={t('traffic')}
          color="#0B63E5"
        />
        <SimpleLineChart
          data={conversionChart}
          title={t('conversionRate')}
          color="#10b981"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SimpleBarChart
          data={bookingsChart}
          title={t('bookings')}
          color="var(--color-primary)"
        />
        {/* Top Clinics */}
        <div className="bg-card border-border rounded-xl border p-5">
          <p className="text-foreground mb-4 text-sm font-semibold">
            {t('topClinics')}
          </p>
          <div className="space-y-4">
            {topClinics.map((c) => {
              const pct = (c.revenue / maxRevenue) * 100;
              return (
                <div key={c.clinic}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-foreground max-w-[60%] truncate text-sm font-medium">
                      {c.clinic}
                    </span>
                    <div className="shrink-0 text-right">
                      <p className="text-foreground text-sm font-semibold">
                        {locale === 'ar'
                          ? `${c.revenue.toLocaleString()} ج.م`
                          : `EGP ${c.revenue.toLocaleString()}`}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {locale === 'ar'
                          ? `${c.bookings} حجوزات`
                          : `${c.bookings} bookings`}
                      </p>
                    </div>
                  </div>
                  <div className="bg-muted h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  bg: string;
}) {
  return (
    <div
      className={`border-border flex items-center gap-4 rounded-xl border p-5 ${bg}`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/60 dark:bg-white/10">
        {icon}
      </div>
      <div>
        <p className="text-foreground text-2xl font-bold">{value}</p>
        <p className="text-muted-foreground mt-0.5 text-xs">{label}</p>
      </div>
    </div>
  );
}
