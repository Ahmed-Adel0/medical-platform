'use client'

import { FormField, FormItem, FormLabel } from '@/components/ui/form'
import { UseFormReturn } from 'react-hook-form'
import { BookingType } from '../schemas/booking.inputs.schema'
import { useTranslations } from 'next-intl'
import { Stethoscope, CheckCircle2, UserRound } from 'lucide-react'
import { DoctorWithServices } from '@/lib/services/users/fetch-doctors.service'

interface MedicalService {
    id: string;
    name_ar: string;
    name_en: string;
    price: number;
    category?: string;
    [key: string]: any;
}

interface BookingServiceFieldsProps {
    form: UseFormReturn<BookingType>
    services: MedicalService[]
    doctors: DoctorWithServices[]
}

interface ServiceCardProps {
    service: MedicalService
    isChecked: boolean
    onSelect: (id: string) => void
}

interface DoctorCardProps {
    doctor: DoctorWithServices
    isChecked: boolean,
    name_ar?: string
    onSelect: (id: string) => void
}

function ServiceCard({ service, isChecked, onSelect }: ServiceCardProps) {
    return (
        <div
            onClick={() => onSelect(service.id)} // بنباصي الـ id عند الاختيار
            className={`flex items-center gap-3 border rounded-xl p-4 leading-none cursor-pointer transition-all duration-200 ${isChecked
                ? 'border-primary/60 bg-primary/5 shadow-sm shadow-primary/10'
                : 'border-border/60 hover:border-primary/30 hover:bg-muted/40'
                }`}
        >
            <FormLabel className="font-medium cursor-pointer leading-none flex-1 flex items-center gap-2 m-0">
                {isChecked && <CheckCircle2 size={14} className="text-primary shrink-0" />}
                {service.name_ar}
            </FormLabel>
            <span className="text-xs font-semibold text-muted-foreground">
                {service.price} ج.م
            </span>
        </div>
    )
}

function DoctorCard({ doctor, isChecked, onSelect }: DoctorCardProps) {
    const doctorName = doctor.profiles?.username?.replace('dr_', 'د. ').replace('_', ' ') || 'طبيب مستعار'

    return (
        <div
            onClick={() => onSelect(doctor.id)}
            className={`flex flex-col gap-1 border rounded-xl p-4 cursor-pointer transition-all duration-200 ${isChecked
                ? 'border-primary/60 bg-primary/5 shadow-sm shadow-primary/10'
                : 'border-border/60 hover:border-primary/30 hover:bg-muted/40'
                }`}
        >
            <div className="flex items-center justify-between w-full">
                <FormLabel className="font-semibold cursor-pointer leading-none flex items-center gap-2 m-0 text-sm text-foreground">
                    {isChecked && <CheckCircle2 size={14} className="text-primary shrink-0" />}
                    {doctorName}
                </FormLabel>
            </div>
            <span className="text-xs text-muted-foreground mr-5">
                التخصص: {doctor.specialty}
            </span>
        </div>
    )
}

export function BookingServiceFields({ form, services, doctors }: BookingServiceFieldsProps) {
    const t = useTranslations('booking')

    return (
        <div className="space-y-8">
            {/* سكشن الخدمات */}
            <div className="space-y-4">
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
                                {services.map((s) => (
                                    <ServiceCard
                                        key={s.id}
                                        service={s}
                                        isChecked={field.value === s.id} // المقارنة بقت بالـ id
                                        onSelect={(id) => {
                                            field.onChange(id) // حفظ الـ id جوه الفورم
                                            form.setValue('doctor_id', '') // تفريغ حقل الدكتور عند تغيير الخدمة
                                        }}
                                    />
                                ))}
                            </div>

                            {form.formState.errors.service && (
                                <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                    {t(form.formState.errors.service.message as any)}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
            </div>

            {/* سكشن الدكاترة */}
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
                    render={({ field }) => {
                        const selectedServiceId = form.watch('service')

                        const availableDoctors = doctors.filter((doc: any) => {
                            if (!selectedServiceId) return true

                            const directIds = doc.service_ids || doc.service_id
                            if (Array.isArray(directIds)) {
                                return directIds.some((id) => String(id).trim() === selectedServiceId.trim())
                            }

                            const embeddedServices = doc.services || doc.medical_services
                            if (Array.isArray(embeddedServices)) {
                                return embeddedServices.some((s) => String(s.id).trim() === selectedServiceId.trim())
                            }

                            return false
                        })

                        return (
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
                                                onSelect={(id) => field.onChange(id)}
                                            />
                                        ))
                                    )}
                                </div>

                                {form.formState.errors.doctor_id && (
                                    <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                        {t(form.formState.errors.doctor_id.message as any)}
                                    </p>
                                )}
                            </FormItem>
                        )
                    }}
                />
            </div>
        </div>
    )
}