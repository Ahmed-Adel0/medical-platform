'use client';

import { useState, useEffect } from 'react';
import { useWatch } from 'react-hook-form';
import { UseFormReturn } from 'react-hook-form';
import { ServiceSection } from './_components/ServiceSection';
import { DoctorSection } from '../DoctorSection';
import { ScheduleSection } from '../ScheduleSection';
import { BookingType } from '../../schemas/booking.inputs.schema';
import useSchedule from '../../hooks/useSchedules';
import { DoctorUser } from '@/lib/schema/users/user.schema';

interface MedicalService {
    id: string;
    name_ar: string;
    name_en: string;
    price: number;
    category?: string;
    [key: string]: any;
}

interface BookingServiceFieldsProps {
    form: UseFormReturn<BookingType>;
    services: MedicalService[];
    doctors: DoctorUser[];
}

const DAYS_OF_WEEK = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const DAYS_MAPPING: Record<string, string> = {
    SUNDAY: 'الأحد',
    MONDAY: 'الإثنين',
    TUESDAY: 'الثلاثاء',
    WEDNESDAY: 'الأربعاء',
    THURSDAY: 'الخميس',
    FRIDAY: 'الجمعة',
    SATURDAY: 'السبت',
};

function getActualDateString(targetDayName: string): string {
    const now = new Date();
    let daysToAdd = DAYS_OF_WEEK.indexOf(targetDayName) - now.getDay();
    if (daysToAdd < 0) daysToAdd += 7;
    const targetDate = new Date(now);
    targetDate.setDate(targetDate.getDate() + daysToAdd);
    return targetDate.toISOString().split('T')[0];
}

export function BookingServiceFields({ form, services, doctors }: BookingServiceFieldsProps) {
    const selectedServiceId = useWatch({ control: form.control, name: 'service' });
    const selectedDoctorId = useWatch({ control: form.control, name: 'doctor_id' });
    const appointmentDate = useWatch({ control: form.control, name: 'appointmentDate' });
    const [selectedDayTab, setSelectedDayTab] = useState<string>('');
    const { data: slots = [] } = useSchedule(selectedDoctorId || undefined, appointmentDate || '');

    const availableDoctors = doctors.filter((doc: any) => {
        if (!selectedServiceId) return true;
        const directIds = doc.service_ids ?? doc.service_id;
        if (Array.isArray(directIds)) {
            return directIds.some((id) => String(id).trim() === selectedServiceId.trim());
        }
        const embeddedServices = doc.services ?? doc.medical_services;
        return Array.isArray(embeddedServices) && embeddedServices.some((s) => String(s.id).trim() === selectedServiceId.trim());
    });

    useEffect(() => {
        setSelectedDayTab('');
        form.setValue('appointmentDate', '');
        form.setValue('date', '');
        form.setValue('time_slot', '');
    }, [selectedDoctorId, selectedServiceId, form]);

    return (
        <div className="space-y-8">
            <ServiceSection form={form} services={services} />

            <DoctorSection form={form} availableDoctors={availableDoctors} />

            <ScheduleSection
                form={form}
                slots={slots}
                selectedDoctorId={selectedDoctorId || undefined}
                selectedDayTab={selectedDayTab}
                setSelectedDayTab={setSelectedDayTab}
                getActualDateString={getActualDateString}
                daysMapping={DAYS_MAPPING}
                daysOfWeekNames={DAYS_OF_WEEK}
            />
        </div>
    );
}