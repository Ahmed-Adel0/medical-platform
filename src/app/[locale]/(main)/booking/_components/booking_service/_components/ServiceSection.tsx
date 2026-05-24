'use client'

import { UseFormReturn } from 'react-hook-form'
import { FormField, FormItem } from '@/components/ui/form'
import { useTranslations } from 'next-intl'
import { Stethoscope, AlertCircle } from 'lucide-react'
import { ServiceCard } from './ServiceCard'
import { BookingType } from '../../../schemas/booking.inputs.schema'

interface MedicalService {
    id: string;
    name_ar: string;
    name_en: string;
    price: number;
    category?: string;
    [key: string]: any;
}

interface ServiceSectionProps {
    form: UseFormReturn<BookingType>
    services: MedicalService[]
}

export function ServiceSection({ form, services }: ServiceSectionProps) {
    const t = useTranslations('booking')

    return (
        <div className="space-y-4">

            {/* title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-3 w-full">
                <h3 className="mb-0 border-none pb-0 flex items-center gap-2.5 text-sm font-semibold text-foreground">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground shrink-0">
                        <Stethoscope size={15} />
                    </span>
                    {t('details.service')}
                </h3>
            </div>

            <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                    <FormItem>
                        <div className="grid sm:grid-cols-2 gap-3">

                            {/* map */}
                            {services.map((s) => (
                                <ServiceCard
                                    key={s.id}
                                    service={s}
                                    isChecked={field.value === s.id}
                                    onSelect={(id) => {
                                        field.onChange(id)
                                        form.setValue('doctor_id', '')
                                        form.setValue('date', '')
                                    }}
                                />
                            ))}
                        </div>

                        {form.formState.errors.service && (
                            <div className="text-xs text-destructive mt-3 p-3 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-2 animate-in fade-in-50 duration-200">
                                <AlertCircle size={14} className="shrink-0" />
                                <span className="font-medium">
                                    {form.formState.errors.service.message}
                                </span>
                            </div>
                        )}
                    </FormItem>
                )}
            />
        </div>
    )
}