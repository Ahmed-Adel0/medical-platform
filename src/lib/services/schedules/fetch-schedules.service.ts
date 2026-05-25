import { SupabaseClient } from '@supabase/supabase-js';

type Props = {
    client: SupabaseClient;
    doctorId: string;
    day?: string;
};

export async function fetchSchedulesService({ client, doctorId, day }: Props) {
    let query = client
        .from('doctor_schedules')
        .select(`id, doctor_id, start_time, end_time, day_of_week, slot_duration, is_active`)
        .eq('doctor_id', doctorId)
        .eq('is_active', true);

    if (day) {
        query = query.eq('day_of_week', day);
    }

    const { data, error } = await query;
    return { data, error };
}