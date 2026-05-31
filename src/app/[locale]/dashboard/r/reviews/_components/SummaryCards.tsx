import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { ReviewStatus } from '@/types/dashboard';
import type { ReviewRecord } from '@/lib/services/reviews/fetch-reviews.service';

interface SummaryCardsProps {
    reviews: ReviewRecord[];
    isLoading: boolean;
}

export function SummaryCards({ reviews, isLoading }: SummaryCardsProps) {
    const t = useTranslations('dashboard.reviews');
    const colors: Record<ReviewStatus, string> = {
        PENDING: 'text-amber-500',
        APPROVED: 'text-emerald-500',
        REJECTED: 'text-rose-500',
    };

    return (
        <div className="grid grid-cols-3 gap-3">
            {(['PENDING', 'APPROVED', 'REJECTED'] as ReviewStatus[]).map((s) => (
                <div key={s} className="rounded-xl border border-border bg-card p-4 text-center">
                    <p className={cn('text-2xl font-bold', colors[s])}>
                        {isLoading ? '—' : reviews.filter((r) => r.status === s).length}
                    </p>
                    <p className="mt-1 text-xs capitalize text-muted-foreground">
                        {t(`filters.${s.toLowerCase()}`)}
                    </p>
                </div>
            ))}
        </div>
    );
}