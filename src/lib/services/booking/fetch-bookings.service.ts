import { SupabaseClient } from '@supabase/supabase-js';

export interface BookingRecord {
    id: string;
    patient_id: string;
    doctor_id: string;
    booking_date: string;
    time_slot: string;
    status: string;
    service?: string;
    note?: string;
    created_at: string;
}

export async function fetchBookings(client: SupabaseClient): Promise<BookingRecord[]> {
    const { data, error } = await client
        .from('bookings')
        .select('*');

    if (error) {
        console.error("Error fetching bookings:", error.message);
        throw error;
    }

    return (data as BookingRecord[]) || [];
}