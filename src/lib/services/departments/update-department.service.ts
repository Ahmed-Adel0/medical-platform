'use server';

import { createClient } from '@/lib/api/server';
import { Department } from '@/lib/schema/departments/departments.schema';

export async function updateDepartment(id: string, data: Partial<Department>) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { success: false, error: 'غير مسجل الدخول' };

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (!profile || !['ADMIN', 'RECEPTIONIST'].includes(profile.role)) {
        return { scucess: false, error: 'ليس لديك صلاحية' };
    }

    const { error } = await supabase
        .from("departments")
        .update(data)
        .eq('id', id);

    if (error) return { success: false, error: error.message };

    return { success: true };
}