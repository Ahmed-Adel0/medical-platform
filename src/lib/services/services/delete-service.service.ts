'use server'

import { createClient } from '@/lib/api/server'

export async function deleteService(id: string) {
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

    const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id)

    if (error) {
        console.error("خطأ أثناء الحذف:", error.message)
        return { success: false, error: error.message }
    }

    return { success: true }
}