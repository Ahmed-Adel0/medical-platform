'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';

import { fetchReviews } from '@/lib/services/reviews/fetch-reviews.service';
import { deleteReview } from '@/lib/services/reviews/delete-review.service';
import { createReview, CreateReviewInput } from '@/lib/services/reviews/create-review-status.service';

export default function useReviews() {
    const queryClient = useQueryClient();
    const t = useTranslations('dashboard.reviews');

    // ─── READ ────────────────────────────────────────────────────────────────────
    const { data: reviews = [], isLoading } = useQuery({
        queryKey: ['reviews'],
        queryFn: fetchReviews,
        staleTime: 1000 * 60 * 2,
    });

    // ─── CREATE ──────────────────────────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: CreateReviewInput) => createReview(data),
        onSuccess: (result) => {
            if (!result.success) {
                toast.error(result.error ?? t('errorGeneric'));
                return;
            }
            toast.success(t('toastCreated'));
            queryClient.invalidateQueries({ queryKey: ['reviews'] });
        },
        onError: () => toast.error(t('errorGeneric')),
    });

    // ─── DELETE ──────────────────────────────────────────────────────────────────
    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteReview(id),
        onSuccess: (result) => {
            if (!result.success) {
                toast.error(result.error ?? t('errorGeneric'));
                return;
            }
            toast.success(t('toastDeleted'));
            queryClient.invalidateQueries({ queryKey: ['reviews'] });
        },
        onError: () => toast.error(t('errorGeneric')),
    });

    return {
        reviews,
        isLoading,

        createReview: createMutation.mutate,
        isCreating: createMutation.isPending,

        deleteReview: deleteMutation.mutate,
        isDeleting: deleteMutation.isPending,
        deletingId: deleteMutation.variables ?? null,
    };
}