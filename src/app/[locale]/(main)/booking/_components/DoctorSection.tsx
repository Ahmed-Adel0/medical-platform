'use client';

import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem } from '@/components/ui/form';
import { useTranslations } from 'next-intl';
import { UserRound, AlertCircle } from 'lucide-react';
import { DoctorCard } from './DoctorCard';
import { BookingType } from '../schemas/booking.inputs.schema';
import { DoctorUser } from '@/lib/schema/users/user.schema';

interface DoctorSectionProps {
  form: UseFormReturn<BookingType>;
  availableDoctors: DoctorUser[];
}

export function DoctorSection({ form, availableDoctors }: DoctorSectionProps) {
  const t = useTranslations('booking');

  return (
    <div className="space-y-4">
      <div className="border-border flex w-full flex-col justify-between gap-4 border-b pb-3 sm:flex-row sm:items-center">
        <h3 className="text-foreground mb-0 flex items-center gap-2.5 border-none pb-0 text-sm font-semibold">
          <span className="bg-secondary/20 text-foreground flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
            <UserRound size={15} />
          </span>
          اختيار الطبيب المعالج
        </h3>
      </div>

      <FormField
        control={form.control}
        name="doctor_id"
        render={({ field }) => (
          <FormItem>
            <div className="grid gap-3 sm:grid-cols-2">
              {availableDoctors.length === 0 ? (
                <div className="text-muted-foreground rounded-xl border border-dashed p-6 text-center text-xs sm:col-span-2">
                  لا توجد أطباء متاحين للخدمة المختارة حالياً.
                </div>
              ) : (
                availableDoctors.map((doc) => (
                  <DoctorCard
                    key={doc.id}
                    doctor={doc}
                    isChecked={field.value === doc.id}
                    onSelect={(id) => {
                      field.onChange(id);
                      form.setValue('date', '');
                    }}
                  />
                ))
              )}
            </div>

            {form.formState.errors.doctor_id && (
              <div className="text-destructive bg-destructive/10 border-destructive/20 animate-in fade-in-50 mt-3 flex items-center gap-2 rounded-xl border p-3 text-xs duration-200">
                <AlertCircle size={14} className="shrink-0" />
                <span className="font-medium">
                  {t(form.formState.errors.doctor_id.message as any)}
                </span>
              </div>
            )}
          </FormItem>
        )}
      />
    </div>
  );
}
