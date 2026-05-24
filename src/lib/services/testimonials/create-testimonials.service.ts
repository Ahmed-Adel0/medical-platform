'use server'
import useUser from '@/app/[locale]/hooks/useGetUser';
import { createClient } from '@/lib/api/server';
import {
    AddTestimonialPayload,
    Testimonial,
} from '@/lib/types/testimonials/testimonials';

export const createTestimonialService = async (payload: AddTestimonialPayload): Promise<void> => {
    const client = await createClient();
    const { user } = useUser()

    if (!user) {
        throw new Error('المستخدم غير موجود، لا يمكن إضافة الشهادة');
    }

    const { error: insertError } = await client
        .from('testimonials')
        .insert([payload]);

    if (insertError) throw new Error(insertError.message);

    return;
};