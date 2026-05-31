'use client';

import { useState, useEffect, Suspense } from 'react';
import { Plus } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { useSearchParams } from 'next/navigation';

import { cn } from '@/lib/utils';
import type { ReviewStatus } from '@/types/dashboard';
import { Button } from '@/components/ui/button';
import useReviews from './hooks/useReviews';
import { ReviewCardSkeleton } from './_components/ReviewCardSkeleton';
import { SummaryCards } from './_components/SummaryCards';
import { CreateReviewModal, ReviewFormValues } from './_components/CreateReviewModal';
import { ReviewCard } from './_components/ReviewCard';

function ReviewsPageContent() {
  const t = useTranslations('dashboard.reviews');
  const locale = useLocale();
  const searchParams = useSearchParams();

  const { reviews, isLoading, createReview, isCreating, deleteReview, isDeleting, deletingId } =
    useReviews();

  const [filter, setFilter] = useState<ReviewStatus | 'all'>('all');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id || isLoading) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-primary/40');
      setTimeout(() => el.classList.remove('ring-2', 'ring-primary/40'), 3000);
    }
  }, [searchParams, isLoading]);

  const filters: { labelKey: string; value: ReviewStatus | 'all' }[] = [
    { labelKey: 'filters.all', value: 'all' },
    { labelKey: 'filters.pending', value: 'PENDING' },
    { labelKey: 'filters.approved', value: 'APPROVED' },
    { labelKey: 'filters.rejected', value: 'REJECTED' },
  ];

  const filtered =
    filter === 'all' ? reviews : reviews.filter((r) => r.status === filter);

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      locale === 'ar'
        ? 'هل أنت متأكد من حذف هذا التقييم؟'
        : 'Are you sure you want to delete this review?',
    );
    if (confirmed) deleteReview(id);
  };

  const handleSave = (data: ReviewFormValues) => {
    createReview(data);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <SummaryCards reviews={reviews} isLoading={isLoading} />

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
              filter === f.value
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-muted-foreground hover:bg-accent',
            )}
          >
            {t(f.labelKey)}
          </button>
        ))}
        <span className="ml-auto text-sm text-muted-foreground">
          {t('count', { count: filtered.length })}
        </span>
        <Button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          {t('addReview')}
        </Button>
      </div>

      {showForm && (
        <CreateReviewModal
          onClose={() => setShowForm(false)}
          onSave={handleSave}
          isSaving={isCreating}
        />
      )}

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <ReviewCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="py-16 text-center text-muted-foreground">{t('empty')}</div>
      )}

      {!isLoading && filtered.length > 0 && (
        <div className="space-y-3">
          {filtered.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onDelete={() => handleDelete(review.id)}
              isDeleting={isDeleting && deletingId === review.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-muted-foreground">Loading...</div>}>
      <ReviewsPageContent />
    </Suspense>
  );
}