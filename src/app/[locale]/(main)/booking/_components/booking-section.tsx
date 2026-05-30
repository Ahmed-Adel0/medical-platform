"use client";

import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import SectionHeader from '@/components/shared/section-header';
import useBooking from '../hooks/useBooking';
import { BookingPersonalFields } from './BookingPersonalFields';
import { BookingServiceFields } from './booking_service/BookingServiceFields';
import { BookingNoteField } from './BookingNoteField';
import { bookingSchema, BookingType } from '../schemas/booking.inputs.schema';
import { SupabaseBookingSchema } from '@/lib/schema/booking/booking.schema';
import useUser from '@/app/[locale]/hooks/useGetUser';
import useService from '@/app/[locale]/(main)/dashboard/r/services/hooks/useService';

interface BookingSectionProps {
  hideHeader?: boolean;
}

export default function BookingSection({ hideHeader = false }: BookingSectionProps) {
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
        <section id="booking" className="relative w-full overflow-hidden scroll-mt-24">
            <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col">
                {!hideHeader && (
                    <SectionHeader badge={t('title')} title={t('title')} theme="light" className="mb-12 w-full" />
                )}
                
                <div className="w-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <BookingPersonalFields form={form} />
                            <BookingServiceFields
                                form={form}
                                services={services as any}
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
