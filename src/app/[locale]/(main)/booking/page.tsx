'use client'

import { Form } from '@/components/ui/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { bookingSchema, BookingType } from './schemas/booking.inputs.schema'
import { useTranslations } from 'next-intl'
import SectionHeader from '@/components/shared/section-header'
import useBooking from './hooks/useBooking'
import { BookingPersonalFields } from './_components/BookingPersonalFields'
import { BookingServiceFields } from './_components/BookingServiceFields'
import useUser from '../../hooks/useGetUser'
import { SupabaseBookingPayload } from './types/parser.type'
import { BookingNoteField } from './_components/BookingNoteField'

export default function Booking() {

    const t = useTranslations('booking')
    const { createBooking, isLoading, services, doctors } = useBooking()
    const { user } = useUser()
    const form = useForm<BookingType>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: '',
            phone: '',
            doctor_id: '',
            service: '',
            date: '',
            time: '',
            note: '',
        },
    })

    const parsedData = (data: BookingType): SupabaseBookingPayload => {
        return {
            patient_id: user?.id || '',
            doctor_id: data.doctor_id,
            name: data.name,
            phone: data.phone,
            service: data.service,
            booking_date: data.date,
            time_slot: data.time,
            notes: data.note || null,
            status: "PENDING",
        };
    };

    const onSubmit = async (formData: BookingType) => {

        if (!user?.id) {
            console.error("User is not authenticated yet.")
            return
        }

        const submittingData = parsedData(formData)
        console.log(submittingData)
        // createBooking(submittingData)
    }

    console.log(doctors)
    return (
        <section id="booking" className="relative overflow-hidden py-10">
            <div className="relative z-10 max-w-4xl mx-auto flex items-start flex-col w-full">

                {/* Section Header */}
                <SectionHeader
                    badge={t('title')}
                    title={t('title')}
                    theme="light"
                    className="mb-8 w-full flex items-start"
                />

                {/* Form Card */}
                <div className="w-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                            {/* 1. Personal & Appointment Details */}
                            <BookingPersonalFields form={form} />

                            {/* 2. Medical Services Selector */}
                            <BookingServiceFields form={form} services={services} doctors={doctors} />

                            {/* 3. Notes & Submission */}
                            <BookingNoteField form={form} isLoading={isLoading} />

                        </form>
                    </Form>
                </div>

            </div>
        </section>
    )
}