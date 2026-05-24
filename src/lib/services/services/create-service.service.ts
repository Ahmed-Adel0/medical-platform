'use server'

import { createClient } from '@/lib/api/server'

export interface ServiceInput {
    name: string;
    price: number;
    duration_minutes: number;
    departmentId: string;
}

export async function createService(data: ServiceInput) {
    const supabase = await createClient()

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

    const { data: newService, error } = await supabase
        .from('services')
        .insert({
            name: data.name,
            price: data.price,
            duration_minutes: data.duration_minutes,
            departmentId: data.departmentId,
        })
        .select()
        .single()

    if (error) {
        console.error("خطأ إضافة الخدمة:", error.message)
        if (error.code === '23505') {
            return { success: false, error: 'اسم الخدمة موجود بالفعل' }
        }
        return { success: false, error: error.message }
    }

    return { success: true, data: newService }
}