'use client';

import { Users, CalendarDays, Sparkles, Clock, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { StatCardWidget } from '@/components/dashboard/widgets/StatCardWidget';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import useBooking from '@/app/[locale]/(main)/booking/hooks/useBooking';
import { cn } from '@/lib/utils';

type StatusFilter = 'ALL' | 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

const STATUS_FILTERS: { value: StatusFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'ALL', label: 'الكل', icon: <Users size={13} /> },
    { value: 'PENDING', label: 'انتظار', icon: <Clock size={13} /> },
    { value: 'CONFIRMED', label: 'مؤكد', icon: <CheckCircle2 size={13} /> },
    { value: 'CANCELLED', label: 'ملغي', icon: <XCircle size={13} /> },
    { value: 'COMPLETED', label: 'مكتمل', icon: <RefreshCw size={13} /> },
];

export default function DashboardPage() {
    const t = useTranslations('dashboard.overview');
    const tBookings = useTranslations('dashboard.bookings');
    const { bookings, isLoading, updateBookingStatus } = useBooking();

    const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    const PAGE_SIZE = 10;

    const stats = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        return {
            total: bookings.length,
            today: bookings.filter(b => b.booking_date === today).length,
            pending: bookings.filter(b => b.status === 'PENDING').length,
            confirmed: bookings.filter(b => b.status === 'CONFIRMED').length,
        };
    }, [bookings]);

    const statsCards = [
        { id: 'all', label: t('totalBookings'), value: stats.total, icon: <Users size={18} />, color: 'blue' },
        { id: 'today', label: t('todayBookings'), value: stats.today, icon: <CalendarDays size={18} />, color: 'green' },
        { id: 'pending', label: 'انتظار', value: stats.pending, icon: <Clock size={18} />, color: 'amber' },
        { id: 'confirmed', label: 'مؤكدة', value: stats.confirmed, icon: <Sparkles size={18} />, color: 'indigo' },
    ];

    const filtered = useMemo(() => {
        if (statusFilter === 'ALL') return bookings;
        return bookings.filter(b => b.status === statusFilter);
    }, [bookings, statusFilter]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    const handleFilterChange = (f: StatusFilter) => {
        setStatusFilter(f);
        setCurrentPage(1);
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64 text-muted-foreground text-sm gap-2">
                <RefreshCw size={16} className="animate-spin" />
                جاري التحميل…
            </div>
        );
    }

    return (
        <div className="space-y-6 px-5">

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {statsCards.map((item) => (
                    <StatCardWidget
                        key={item.id}
                        card={{ id: item.id, label: item.label, value: item.value.toString(), change: 0, trend: 'neutral', icon: 'users', color: item.color as any }}
                        icon={item.icon}
                    />
                ))}
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border px-5 py-4">
                    <h2 className="text-foreground text-sm font-semibold">
                        جدول الحجوزات
                        <span className="mr-2 text-xs text-muted-foreground font-normal">({filtered.length} حجز)</span>
                    </h2>
                    <Link href="/dashboard/r/bookings" className="text-primary text-xs font-medium hover:underline shrink-0">
                        {t('viewAll')}
                    </Link>
                </div>

                <div className="flex gap-1 px-5 py-3 border-b border-border bg-muted/30 overflow-x-auto">
                    {STATUS_FILTERS.map(({ value, label, icon }) => (
                        <button
                            key={value}
                            onClick={() => handleFilterChange(value)}
                            className={cn(
                                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
                                statusFilter === value
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            )}
                        >
                            {icon}
                            {label}
                        </button>
                    ))}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b border-border bg-muted/40">
                            <tr>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">#</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">{tBookings('table.patient')}</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">رقم الهاتف</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">الخدمة</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">{tBookings('table.dateTime')}</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">{tBookings('table.status')}</th>
                                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">إجراء</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="py-12 text-center text-muted-foreground text-sm">
                                        لا توجد حجوزات في هذه الفئة
                                    </td>
                                </tr>
                            ) : (
                                paginated.map((b, idx) => (
                                    <tr key={b.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                                        <td className="px-5 py-3 text-muted-foreground text-xs">
                                            {(currentPage - 1) * PAGE_SIZE + idx + 1}
                                        </td>
                                        <td className="px-5 py-3 font-medium text-foreground">
                                            {(b as any).name || '—'}
                                        </td>
                                        <td className="px-5 py-3 text-muted-foreground" dir="ltr">
                                            {(b as any).phone || '—'}
                                        </td>
                                        <td className="px-5 py-3 text-muted-foreground max-w-[150px] truncate">
                                            {b.service || '—'}
                                        </td>
                                        <td className="px-5 py-3 text-muted-foreground whitespace-nowrap">
                                            <div>{b.booking_date ?? '—'}</div>
                                            <div className="text-xs opacity-70">{b.time_slot ?? ''}</div>
                                        </td>
                                        <td className="px-5 py-3">
                                            <StatusBadgeWidget status={(b.status || 'pending').toLowerCase() as any} />
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-2">
                                                {b.status === 'PENDING' && (
                                                    <>
                                                        <button
                                                            onClick={() => updateBookingStatus({ id: b.id, status: 'CONFIRMED' })}
                                                            className="flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200"
                                                        >
                                                            <CheckCircle2 size={11} />
                                                            تأكيد
                                                        </button>
                                                        <button
                                                            onClick={() => updateBookingStatus({ id: b.id, status: 'CANCELLED' })}
                                                            className="flex items-center gap-1 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors border border-red-200"
                                                        >
                                                            <XCircle size={11} />
                                                            إلغاء
                                                        </button>
                                                    </>
                                                )}
                                                {b.status === 'CONFIRMED' && (
                                                    <button
                                                        onClick={() => updateBookingStatus({ id: b.id, status: 'CANCELLED' })}
                                                        className="flex items-center gap-1 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors border border-red-200"
                                                    >
                                                        <XCircle size={11} />
                                                        إلغاء
                                                    </button>
                                                )}
                                                {(b.status === 'CANCELLED' || b.status === 'COMPLETED') && (
                                                    <span className="text-xs text-muted-foreground">—</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-muted/20">
                        <span className="text-xs text-muted-foreground">
                            صفحة {currentPage} من {totalPages}
                        </span>
                        <div className="flex gap-1">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="px-3 py-1 rounded-md text-xs border border-border disabled:opacity-40 hover:bg-muted transition-colors"
                            >
                                السابق
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .filter(p => Math.abs(p - currentPage) <= 2)
                                .map(p => (
                                    <button
                                        key={p}
                                        onClick={() => setCurrentPage(p)}
                                        className={cn(
                                            'px-3 py-1 rounded-md text-xs border transition-colors',
                                            p === currentPage
                                                ? 'bg-primary text-primary-foreground border-primary'
                                                : 'border-border hover:bg-muted'
                                        )}
                                    >
                                        {p}
                                    </button>
                                ))
                            }
                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-3 py-1 rounded-md text-xs border border-border disabled:opacity-40 hover:bg-muted transition-colors"
                            >
                                التالي
                            </button>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}