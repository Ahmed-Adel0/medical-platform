'use server'
import useUser from '@/app/[locale]/hooks/useGetUser';
import { createClient } from '@/lib/api/server';

export const deleteTestimonialService = async (id: string): Promise<void> => {
    const client = await createClient();
    const { user } = useUser()

    if (!user) {
        throw new Error('المستخدم غير موجود، لا يمكن إضافة الشهادة');
    }

    const { error } = await client
        .from('testimonials')
        .delete()
        .eq('id', id);

    if (error) {
        throw new Error(`خطأ أثناء حذف الشهادة: ${error.message}`);
    }

    return;
};