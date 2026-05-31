'use server';

import { createClient } from '@/lib/api/server';

export async function deleteDoctorById(id: string) {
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
    return { success: false, error: 'ليس لديك صلاحية للقيام بهذا الإجراء' };
  }

  // lazy import عشان ميتحملش على الـ client
  const { supabaseAdmin } = await import('@/lib/api/admin');
  const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(id);

  if (authError) {
    return { success: false, error: authError.message };
  }

  return { success: true };
}
