'use server';

import { createClient } from '@/lib/api/server';
import { supabaseAdmin } from '@/lib/api/admin';

export type Schedule = {
  id: string;
  doctor_id: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  slot_duration: number;
  is_active: boolean;
};

export type ScheduleInput = {
  doctor_id: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  slot_duration: number;
  is_active?: boolean;
};

const DAYS = [
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
];

export async function fetchAllSchedulesService() {
  const { data, error } = await supabaseAdmin
    .from('doctor_schedules')
    .select(
      `
      id, doctor_id, day_of_week,
      start_time, end_time, slot_duration, is_active,
      doctors ( id, profiles ( id, username, full_name, img_url ) )
    `,
    )
    .order('doctor_id')
    .order('day_of_week');

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createScheduleService(input: ScheduleInput) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'غير مسجل الدخول' };

  const { error } = await supabase
    .from('doctor_schedules')
    .insert([{ ...input, is_active: input.is_active ?? true }]);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function updateScheduleService(
  id: string,
  input: Partial<ScheduleInput>,
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('doctor_schedules')
    .update(input)
    .eq('id', id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteScheduleService(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('doctor_schedules')
    .delete()
    .eq('id', id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}
