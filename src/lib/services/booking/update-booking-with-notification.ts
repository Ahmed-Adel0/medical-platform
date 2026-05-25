import { supabaseBrowser } from '@/lib/api/client';
import { sendBookingNotification } from '@/lib/actions/whatsapp/send-booking-notification';

export interface UpdateBookingStatusPayload {
    id: string;
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
}

export async function updateBookingStatusWithNotification(
    payload: UpdateBookingStatusPayload
): Promise<{ success: boolean; error?: string }> {
    try {
        const { id, status } = payload;

        const { error: updateError } = await supabaseBrowser
            .from('bookings')
            .update({ status, updated_at: new Date().toISOString() })
            .eq('id', id);

        if (updateError) {
            throw new Error(`Failed to update booking: ${updateError.message}`);
        }

        if (status === 'CONFIRMED' || status === 'CANCELLED') {
            void fetchAndSendNotification(id, status);
        }

        return { success: true };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error updating booking status:', errorMessage);
        return { success: false, error: errorMessage };
    }
}

async function fetchAndSendNotification(bookingId: string, status: string): Promise<void> {
    try {
        const { data: booking, error: bookingError } = await supabaseBrowser
            .from('bookings')
            .select('id, booking_date, time_slot, service, name, phone, doctor_id')
            .eq('id', bookingId)
            .single();

        if (bookingError || !booking) {
            console.error('Failed to fetch booking:', bookingError?.message);
            return;
        }

        const { data: doctorProfile } = await supabaseBrowser
            .from('profiles')
            .select('username')
            .eq('id', booking.doctor_id)
            .single();

        const doctorName = doctorProfile?.username ?? 'الطبيب';

        const result = await sendBookingNotification({
            bookingId: booking.id,
            patientPhone: booking.phone ?? '',
            patientName: booking.name ?? 'المريض',
            doctorName,
            bookingDate: booking.booking_date ?? '',
            timeSlot: booking.time_slot ?? 'لم يتم تحديده',
            serviceName: booking.service ?? 'خدمة طبية',
            status: status as 'CONFIRMED' | 'CANCELLED',
        });

        if (!result.success) {
            console.error('WhatsApp notification failed:', result.error);
        }
    } catch (error) {
        console.error('Error in notification flow:', error);
    }
}