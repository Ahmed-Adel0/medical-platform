'use server';

import { createClient } from '@/lib/api/server';
import { ReviewStatus } from '@/types/dashboard';

export interface ReviewRecord {
    id: string;
    user_id: string;
    rating: number;
    description: string | null;
    status: ReviewStatus;
    created_at: string;
}

export async function fetchReviews(): Promise<ReviewRecord[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('reviews')
        .select(`
            id,
            user_id,
            rating,
            description,
            status,
            created_at
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('خطأ في جلب التقييمات:', error.message);
        return [];
    }

    return (data ?? []) as ReviewRecord[];
}