'use client';

import { useState, useEffect } from 'react';
import { mockReviews } from '@/lib/mock/dashboard.mock';
import type { Review, ReviewStatus } from '@/types/dashboard';
import { CheckCircle, XCircle, Trash2, Star } from 'lucide-react';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [filter, setFilter] = useState<ReviewStatus | 'all'>('all');
  const t = useTranslations('dashboard.reviews');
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

  const filters: { labelKey: string; value: ReviewStatus | 'all' }[] = [
    { labelKey: 'filters.all', value: 'all' },
    { labelKey: 'filters.pending', value: 'pending' },
    { labelKey: 'filters.approved', value: 'approved' },
    { labelKey: 'filters.rejected', value: 'rejected' },
  ];

  const filtered =
    filter === 'all' ? reviews : reviews.filter((r) => r.status === filter);

  const updateStatus = (id: string, status: ReviewStatus) =>
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  const deleteReview = (id: string) => {
    if (
      window.confirm(
        'Are you sure you want to delete this item? / هل أنت متأكد من الحذف؟',
      )
    ) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {(['pending', 'approved', 'rejected'] as ReviewStatus[]).map((s) => {
          const count = reviews.filter((r) => r.status === s).length;
          return (
            <div
              key={s}
              className="bg-card border-border rounded-xl border p-4 text-center"
            >
              <p className="text-foreground text-2xl font-bold">{count}</p>
              <p className="text-muted-foreground mt-1 text-xs capitalize">
                {t(`filters.${s}`)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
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

      {/* Review Cards */}
      <div className="space-y-3">
        {filtered.map((review) => (
          <ReviewCard
            id={review.id}
            key={review.id}
            review={review}
            onApprove={() => updateStatus(review.id, 'approved')}
            onReject={() => updateStatus(review.id, 'rejected')}
            onDelete={() => deleteReview(review.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-muted-foreground py-16 text-center">
            {t('empty')}
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewCard({
  id,
  review,
  onApprove,
  onReject,
  onDelete,
}: {
  id?: string;
  review: Review;
  onApprove: () => void;
  onReject: () => void;
  onDelete: () => void;
}) {
  const t = useTranslations('dashboard.reviews');

  const patientName = review.patientName;
  const doctorName = review.doctorName;
  const clinicName = review.clinicName;

  return (
    <div
      id={id}
      className="bg-card border-border rounded-xl border p-5 transition-all duration-200 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left: Patient + comment */}
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
            {patientName
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="text-foreground text-sm font-medium">
                {patientName}
              </span>
              <span className="text-muted-foreground text-xs">
                → {doctorName}
              </span>
              <StatusBadgeWidget status={review.status} />
            </div>
            {/* Stars */}
            <div className="mb-2 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-3.5 w-3.5',
                    i < review.rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-muted-foreground',
                  )}
                />
              ))}
              <span className="text-muted-foreground ml-1 text-xs rtl:mr-1">
                {review.rating}/5
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {review.comment}
            </p>
            <p className="text-muted-foreground mt-2 text-xs">
              {clinicName} · {review.createdAt}
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex shrink-0 flex-col gap-2">
          {review.status !== 'approved' && (
            <button
              onClick={onApprove}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600 transition-colors hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              {t('approve')}
            </button>
          )}
          {review.status !== 'rejected' && (
            <button
              onClick={onReject}
              className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-600 transition-colors hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400"
            >
              <XCircle className="h-3.5 w-3.5" />
              {t('reject')}
            </button>
          )}
          <button
            onClick={onDelete}
            className="flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t('delete')}
          </button>
        </div>
      </div>
    </div>
  );
}
