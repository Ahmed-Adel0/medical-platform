export type SupabaseBookingPayload = {
    id?: string;
    patient_id: string;
    doctor_id: string;
    // service_id: string,
    name: string;
    phone: string;
    service: string;
    booking_date: string;
    time_slot: string;
    notes: string | null;
    status: string;
};