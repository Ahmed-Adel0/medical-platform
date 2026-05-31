'use server';

import { createClient } from '@/lib/api/server';

export interface ServiceInput {
  name: string;
  description?: string | null;
  icon?: string | null;
  price?: number | null;
  duration_minutes?: number | null;
  departmentId?: string | null;
}

export async function createService(data: ServiceInput) {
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

  if (!profile || !['ADMIN', 'RECEPTIONIST'].includes(profile.role)) {
    return { success: false, error: 'ليس لديك صلاحية' };
  }

  const { data: newService, error } = await supabase
    .from('services')
    .insert({
      name: data.name,
      description: data.description ?? null,
      icon: data.icon ?? 'Stethoscope',
      price: data.price ?? null,
      duration_minutes: data.duration_minutes ?? null,
      departmentId: data.departmentId ?? null,
    })
    .select()
    .single();

  if (error) {
    if (error.code === '23505')
      return { success: false, error: 'اسم الخدمة موجود بالفعل' };
    return { success: false, error: error.message };
  }

  return { success: true, data: newService };
}
