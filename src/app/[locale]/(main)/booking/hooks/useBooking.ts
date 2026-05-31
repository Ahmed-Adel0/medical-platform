'use client';
import { supabaseBrowser } from '@/lib/api/client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import useUser from '@/app/[locale]/hooks/useGetUser';
import { SupabaseBookingSchema } from '@/lib/schema/booking/booking.schema';
import { fetchBookings } from '@/lib/services/booking/fetch-bookings.service';
import { cancelBooking } from '@/lib/services/booking/cancel-booking.service';
import { updateBookingStatusWithNotification } from '@/lib/services/booking/update-booking-with-notification';
import useDoctor from '@/app/[locale]/dashboard/r/doctors/hooks/useDoctor';

function isPastAppointment(bookingDate: string, timeSlot: string): boolean {
    const [h, m] = timeSlot.slice(0, 5).split(':').map(Number);
    const apptEnd = new Date(`${bookingDate}T00:00:00`);
    apptEnd.setHours(h, m, 0, 0);
    return apptEnd < new Date();
}

export default function useBooking() {
    const queryClient = useQueryClient();
    const { user } = useUser();
    const { doctors, isLoading: isLoadingDoctors } = useDoctor();
    const t = useTranslations('booking');

    const createBookingMutation = useMutation({
        mutationFn: async (formData: SupabaseBookingSchema) => {
            if (!user) throw new Error('errors.unauthorized');

            if (!formData.schedule_id || !formData.appointmentDate || !/^\d{4}-\d{2}-\d{2}$/.test(formData.appointmentDate)) {
                throw new Error('errors.incomplete_data');
            }

            const selectedDate = new Date(formData.appointmentDate);
            selectedDate.setHours(0, 0, 0, 0);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) throw new Error('errors.past_date');

            if (formData.time_slot && isPastAppointment(formData.appointmentDate, formData.time_slot)) {
                throw new Error('errors.past_appointment');
            }

            const { data: conflict } = await supabaseBrowser
                .from('bookings')
                .select('id')
                .eq('doctor_id', formData.doctor_id)
                .eq('booking_date', formData.appointmentDate)
                .eq('time_slot', formData.time_slot)
                .neq('status', 'CANCELLED')
                .maybeSingle();

            if (conflict) throw new Error('errors.appointment_booked');

            const { data: bookingData, error: bookingError } = await supabaseBrowser
                .from('bookings')
                .insert({
                    patient_id: formData.patient_id,
                    doctor_id: formData.doctor_id,
                    schedule_id: formData.schedule_id,
                    name: formData.name,
                    phone: formData.phone,
                    service: formData.service,
                    booking_date: formData.appointmentDate,
                    time_slot: formData.time_slot || null,
                    duration: formData.duration || null,
                    notes: formData.note || null,
                    status: 'PENDING',
                })
                .select();

            if (bookingError) {
                if (bookingError.code === '23505') throw new Error('errors.appointment_booked');
                throw bookingError;
            }

            return bookingData;
        },
        onMutate: () => toast.loading(t('loading'), { id: 'booking-action' }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            queryClient.invalidateQueries({ queryKey: ['schedules'] });
            toast.success(t('confirm'), { id: 'booking-action' });
        },
        onError: (error: Error) => {
            const errorKey = error.message.startsWith('errors.') ? error.message : 'errors.service_error';
            const errorMessage = t(errorKey as any);
            toast.error(errorMessage, { id: 'booking-action' });
        },
    });

    const { data: bookings = [], isLoading: isLoadingBookings } = useQuery({
        queryKey: ['bookings'],
        queryFn: () => fetchBookings(supabaseBrowser),
        select: (data) => {
            const now = new Date();
            return data.map((b) => {
                if (
                    (b.status === 'PENDING' || b.status === 'CONFIRMED')
                    && b.booking_date
                    && b.time_slot
                    && isPastAppointment(b.booking_date, b.time_slot)
                ) {
                    return { ...b, status: 'COMPLETED' };
                }
                return b;
            });
        },
    });

    const updateStatusMutation = useMutation({
        mutationFn: async ({ id, status }: { id: string; status: string }) => {
            const result = await updateBookingStatusWithNotification({
                id,
                status: status as 'PENDING' | 'CONFIRMED' | 'CANCELLED',
            });

            if (!result.success) {
                throw new Error(result.error || 'Failed to update booking');
            }

            return result;
        },
        onMutate: () => toast.loading(t('loading'), { id: 'update-status' }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            toast.success(t('confirm'), { id: 'update-status' });
        },
        onError: (error) => {
            const errorMessage = error instanceof Error ? error.message : t('errors.service_error');
            toast.error(errorMessage, { id: 'update-status' });
        },
    });

    const cancelBookingMutation = useMutation({
        mutationFn: cancelBooking,
        onMutate: () => toast.loading(t('loading'), { id: 'cancel-booking' }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            queryClient.invalidateQueries({ queryKey: ['schedules'] });
            toast.success(t('confirm'), { id: 'cancel-booking' });
        },
        onError: () => toast.error(t('errors.service_error'), { id: 'cancel-booking' }),
    });

    return {
        createBooking: createBookingMutation.mutate,
        updateBookingStatus: updateStatusMutation.mutate,
        cancelBooking: cancelBookingMutation.mutate,
        doctors,
        bookings,
        isLoading:
            createBookingMutation.isPending ||
            isLoadingDoctors ||
            isLoadingBookings,
        isUpdating: updateStatusMutation.isPending || cancelBookingMutation.isPending,
        isSuccess: createBookingMutation.isSuccess,
    };
}