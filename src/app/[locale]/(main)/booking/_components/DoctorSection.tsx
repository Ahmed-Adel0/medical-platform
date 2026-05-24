'use client'

import { UseFormReturn } from 'react-hook-form'
import { FormField, FormItem } from '@/components/ui/form'
import { useTranslations } from 'next-intl'
import { UserRound, AlertCircle } from 'lucide-react'
import { DoctorCard } from './DoctorCard'
import { BookingType } from '../schemas/booking.inputs.schema'
import { DoctorUser } from '@/lib/schema/users/user.schema'

interface DoctorSectionProps {
    form: UseFormReturn<BookingType>
    availableDoctors: DoctorUser[]
}

export function DoctorSection({ form, availableDoctors }: DoctorSectionProps) {
    const t = useTranslations('booking')

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-3 w-full">
                <h3 className="mb-0 border-none pb-0 flex items-center gap-2.5 text-sm font-semibold text-foreground">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground shrink-0">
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
                        <div className="grid sm:grid-cols-2 gap-3">
                            {availableDoctors.length === 0 ? (
                                <div className="sm:col-span-2 p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                                    لا توجد أطباء متاحين للخدمة المختارة حالياً.
                                </div>
                            ) : (
                                availableDoctors.map((doc) => (
                                    <DoctorCard
                                        key={doc.id}
                                        doctor={doc}
                                        isChecked={field.value === doc.id}
                                        onSelect={(id) => {
                                            field.onChange(id)
                                            form.setValue('date', '')
                                        }}
                                    />
                                ))
                            )}
                        </div>

                        {form.formState.errors.doctor_id && (
                            <div className="text-xs text-destructive mt-3 p-3 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-2 animate-in fade-in-50 duration-200">
                                <AlertCircle size={14} className="shrink-0" />
                                <span className="font-medium">{t(form.formState.errors.doctor_id.message as any)}</span>
                            </div>
                        )}
                    </FormItem>
                )}
            />
        </div>
    )
}