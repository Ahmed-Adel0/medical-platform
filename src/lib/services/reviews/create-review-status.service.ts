'use server';

import { createClient } from '@/lib/api/server';

export interface CreateReviewInput {
    rating: number;
    description?: string;
}

export async function createReview(data: CreateReviewInput) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { success: false, error: 'غير مسجل الدخول' };

    const { data: review, error } = await supabase
        .from('reviews')
        .insert({
            user_id: user.id,
            rating: data.rating,
            description: data.description ?? null,
            status: 'PENDING',
        })
        .select()
        .single();

    if (error) {
        console.error('خطأ إضافة التقييم:', error.message);
        return { success: false, error: error.message };
    }

    return { success: true, data: review };
}