'use server';

import { createClient } from '@/lib/api/server';
import { Department } from '@/lib/schema/departments/departments.schema';

export async function createDepartment(data: Department) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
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

  const { error } = await supabase.from('departments').insert({
    name: data.name,
    description: data.description,
    manager_name: data.manager_name,
    is_active: data.is_active ?? true,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}
