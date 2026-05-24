'use client';

import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import SectionHeader from '@/components/shared/section-header';
import useBooking from './hooks/useBooking';
import { BookingPersonalFields } from './_components/BookingPersonalFields';
import { BookingServiceFields } from './_components/booking_service/BookingServiceFields';
import { BookingNoteField } from './_components/BookingNoteField';
import { bookingSchema, BookingType } from './schemas/booking.inputs.schema';
import { SupabaseBookingSchema } from '@/lib/schema/booking/booking.schema';
import useUser from '../../hooks/useGetUser';
import useService from '../dashboard/r/services/hooks/useService';

export default function Booking() {
    const t = useTranslations('booking');
    const { createBooking, isLoading, doctors } = useBooking();
    const { services } = useService();
    const { user } = useUser();

    const form = useForm<BookingType>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: '',
            phone: '',
            doctor_id: '',
            service: '',
            date: '',
            time_slot: '',
            appointmentDate: '',
            note: '',
        },
    });

    const onSubmit = async (formData: BookingType) => {
        if (!user?.id) return;

        const submittingData: SupabaseBookingSchema = {
            patient_id: user.id,
            doctor_id: formData.doctor_id,
            schedule_id: formData.date,
            name: formData.name,
            phone: formData.phone,
            service: formData.service,
            appointmentDate: formData.appointmentDate,
            time_slot: formData.time_slot ?? '',
            duration: '',
            note: formData.note ?? '',
            status: 'PENDING',
        };

        createBooking(submittingData);
    };

    return (
        <section id="booking" className="relative overflow-hidden py-10">
            <div className="relative z-10 max-w-4xl mx-auto flex items-start flex-col w-full">
                <SectionHeader badge={t('title')} title={t('title')} theme="light" className="mb-8 w-full flex items-start" />
                <div className="w-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <BookingPersonalFields form={form} />
                            <BookingServiceFields
                                form={form}
                                services={services}
                                doctors={doctors}
                            />
                            <BookingNoteField form={form} isLoading={isLoading} />
                        </form>
                    </Form>
                </div>
            </div>
        </section>
    );
}