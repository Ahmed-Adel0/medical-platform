'use server';

import { createClient } from '@/lib/api/server';
import { ServiceInput } from './create-service.service';

export async function updateService(id: string, data: Partial<ServiceInput>) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { success: false, error: 'غير مسجل الدخول' };

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    const allowedRoles = ['ADMIN', 'RECEPTIONIST'];

    if (!profile || !allowedRoles.includes(profile.role)) {
        return { success: false, error: 'ليس لديك صلاحية' };
    }

    const { data: updated, error } = await supabase
        .from('services')
        .update({
            ...(data.name !== undefined && { name: data.name }),
            ...(data.price !== undefined && { price: data.price }),
            ...(data.duration_minutes !== undefined && { duration_minutes: data.duration_minutes }),
            ...(data.departmentId !== undefined && { departmentId: data.departmentId }),
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('خطأ تعديل الخدمة:', error.message);
        return { success: false, error: error.message };
    }

    return { success: true, data: updated };
}