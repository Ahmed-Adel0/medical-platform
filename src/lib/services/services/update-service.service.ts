'use server';

import { createClient } from '@/lib/api/server';
import { ServiceInput } from './create-service.service';

export async function updateService(id: string, data: Partial<ServiceInput>) {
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

  const { data: updated, error } = await supabase
    .from('services')
    .update({
      name: data.name,
      description: data.description ?? null,
      icon: data.icon ?? 'Stethoscope',
      price: data.price ?? null,
      duration_minutes: data.duration_minutes ?? null,
      departmentId: data.departmentId ?? null,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) return { success: false, error: error.message };

  return { success: true, data: updated };
}
