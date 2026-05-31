import { Star, Trash2, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { ReviewRecord } from '@/lib/services/reviews/fetch-reviews.service';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';

interface ReviewCardProps {
    review: ReviewRecord;
    onDelete: () => void;
    isDeleting: boolean;
}

export function ReviewCard({
    review,
    onDelete,
    isDeleting,
}: ReviewCardProps) {
    const t = useTranslations('dashboard.reviews');

    // show first 8 chars of userId as a short identifier
    const userShortId = review.user_id.slice(0, 8).toUpperCase();

    const statusKey =
        review.status === 'PENDING'
            ? 'pending'
            : review.status === 'APPROVED'
                ? 'approved'
                : 'rejected';

    return (
        <div
            id={review.id}
            className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:shadow-md"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {userShortId.slice(0, 2)}
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">
                                {userShortId}
                            </span>
                            <StatusBadgeWidget status={statusKey} />
                        </div>
                        <div className="mb-2 flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={cn(
                                        'h-3.5 w-3.5',
                                        i < review.rating
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'text-muted-foreground/40',
                                    )}
                                />
                            ))}
                            <span className="ml-1 text-xs text-muted-foreground rtl:mr-1">
                                {review.rating}/5
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {review.description ?? '—'}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                            {new Date(review.created_at).toLocaleDateString('ar-EG', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                            })}
                        </p>
                    </div>
                </div>

                <button
                    onClick={onDelete}
                    disabled={isDeleting}
                    className="flex shrink-0 items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-100 disabled:pointer-events-none disabled:opacity-50 dark:bg-rose-900/30 dark:text-rose-400"
                >
                    {isDeleting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                    )}
                    {t('delete')}
                </button>
            </div>
        </div>
    );
}