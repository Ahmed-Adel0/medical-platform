'use client';

import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import SectionHeader from '@/components/shared/section-header';
import useBooking from '../hooks/useBooking';
import { BookingPersonalFields } from './BookingPersonalFields';
import { BookingNoteField } from './BookingNoteField';
import { bookingSchema, BookingType } from '../schemas/booking.inputs.schema';
import { SupabaseBookingSchema } from '@/lib/schema/booking/booking.schema';
import useUser from '@/app/[locale]/hooks/useGetUser';
import { ServiceSection } from './booking_service/_components/ServiceSection';

interface BookingSectionProps {
  hideHeader?: boolean;
}

export default function BookingSection({
  hideHeader = false,
}: BookingSectionProps) {
  const t = useTranslations('booking');
  const { createBooking, isLoading } = useBooking();
  const { user } = useUser();

  const form = useForm<BookingType>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      service: '',
      note: '',
    },
  });

  const onSubmit = async (formData: BookingType) => {
    if (!user?.id) return;

    const submittingData: SupabaseBookingSchema = {
      patient_id: user.id,
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      note: formData.note ?? '',
      status: 'PENDING',
      time_slot: '',
      duration: '',
      doctor_id: '',
      appointmentDate: '',
    };

    createBooking(submittingData);
  };

  return (
    <section
      id="booking"
      className="relative mt-16 mb-16 w-full scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col">
        {!hideHeader && (
          <SectionHeader
            badge={t('title')}
            title={t('title')}
            theme="light"
            className="mb-10 w-full"
          />
        )}

        {/* Card wrapper */}
        <div className="bg-card/80 border-border/60 shadow-accent/5 w-full rounded-3xl border p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <BookingPersonalFields form={form} />

              <div className="border-border/40 border-t pt-6">
                <ServiceSection form={form} />
              </div>

              <div className="border-border/40 border-t pt-6">
                <BookingNoteField form={form} isLoading={isLoading} />
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
