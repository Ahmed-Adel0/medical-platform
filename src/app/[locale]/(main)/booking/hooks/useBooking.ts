'use client'

import { supabaseBrowser } from '@/lib/api/client'
import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { BookingType } from '../schemas/booking.inputs.schema'
import useUser from '@/app/[locale]/hooks/useGetUser'
import { fetchServices } from '@/lib/services/booking/fetch.service'
import { fetchDoctorsWithServices } from '@/lib/services/users/fetch-doctors.service'

export default function useBooking() {
    const { user } = useUser()

    const createBookingMutation = useMutation({
        mutationFn: async (formData: BookingType) => {
            if (!user) {
                throw new Error("u need to login first")
            }

            const { error } = await supabaseBrowser
                .from("bookings")
                .insert({
                    patient_id: user.id,
                    doctor_id: formData.doctor_id,
                    name: formData.name,
                    phone: formData.phone,
                    service: formData.service,
                    booking_date: formData.date,
                    time_slot: formData.time,
                    notes: formData.note || null,
                    status: 'PENDING'
                })

            if (error) throw new Error(error.message)
        },
        onSuccess: () => {
            toast.success('تم حجز الموعد بنجاح!')
        },
        onError: (error: any) => {
            toast.error(error.message || 'حدث خطأ ما')
        }
    })

    const { data: services = [], isLoading: isLoadingServices } = useQuery({
        queryKey: ['medical_services'],
        queryFn: async () => {
            return await fetchServices(supabaseBrowser)
        }
    })

    const { data: doctors = [], isLoading: isLoadingDoctors } = useQuery({
        queryKey: ['doctors_with_services'],
        queryFn: async () => {
            return await fetchDoctorsWithServices(supabaseBrowser)
        }
    })

    return {
        createBooking: createBookingMutation.mutate,
        services,
        doctors,
        isLoadingServices,
        isLoadingDoctors,
        isLoading: createBookingMutation.isPending,
        isError: createBookingMutation.isError,
        isSuccess: createBookingMutation.isSuccess,
    }
}