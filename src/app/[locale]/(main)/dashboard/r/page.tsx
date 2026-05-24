'use client';

import { Users, CalendarDays, Building, Sparkles } from 'lucide-react';
import { StatCardWidget } from '@/components/dashboard/widgets/StatCardWidget';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import useBooking from '../../booking/hooks/useBooking';
import { useMemo } from 'react';

export default function DashboardPage() {
    const t = useTranslations('dashboard.overview');
    const tBookings = useTranslations('dashboard.bookings');
    const { bookings, isLoading } = useBooking();

    const stats = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        const todayBookings = bookings.filter(b => b.booking_date === today).length;

        return {
            totalBookings: bookings.length,
            todayBookings: todayBookings,
            pendingCount: bookings.filter(b => b.status === 'PENDING').length
        };
    }, [bookings]);

    const recentBookings = bookings.slice(0, 5);

    const statsCards = [
        { id: 'all', label: t('totalBookings'), value: stats.totalBookings, icon: <Users className="h-5 w-5" />, color: 'blue' },
        { id: 'today', label: t('todayBookings'), value: stats.todayBookings, icon: <CalendarDays className="h-5 w-5" />, color: 'green' },
        { id: 'pending', label: 'Pending', value: stats.pendingCount, icon: <Sparkles className="h-5 w-5" />, color: 'indigo' },
    ];

    if (isLoading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {statsCards.map((item) => (
                    <StatCardWidget
                        key={item.id}
                        card={{ id: item.id, label: item.label, value: item.value.toString(), change: 0, trend: 'neutral', icon: 'users', color: item.color as any }}
                        icon={item.icon}
                    />
                ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-card border-border rounded-xl border">
                <div className="border-border flex items-center justify-between border-b px-5 py-4">
                    <h2 className="text-foreground text-sm font-semibold">{t('recentBookings')}</h2>
                    <Link href="/dashboard/r/bookings" className="text-primary text-xs font-medium hover:underline">
                        {t('viewAll')}
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-border bg-muted/40 border-b">
                            <tr>
                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-muted-foreground">{tBookings('table.patient')}</th>
                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-muted-foreground">{tBookings('table.dateTime')}</th>
                                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-muted-foreground">{tBookings('table.status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentBookings.map((b) => (
                                <tr key={b.id} className="border-border hover:bg-muted/30 border-b transition-colors">
                                    <td className="px-5 py-3 font-medium text-foreground">{b.time_slot}</td>
                                    <td className="px-5 py-3 text-muted-foreground">{b.booking_date} · {b.time_slot}</td>
                                    <td className="px-5 py-3">
                                        <StatusBadgeWidget
                                            status={(b.status || 'pending').toLowerCase() as any}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}