'use client';

import { useState, useEffect, useMemo } from 'react';
import { useWatch, UseFormReturn } from 'react-hook-form';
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
    const selectedDepartmentId = useWatch({ control: form.control, name: 'department_id' });
    const selectedDoctorId = useWatch({ control: form.control, name: 'doctor_id' });
    const appointmentDate = useWatch({ control: form.control, name: 'appointmentDate' });

    const [selectedDayTab, setSelectedDayTab] = useState<string>('');
    const { data: slots = [] } = useSchedule(selectedDoctorId || undefined, appointmentDate || '');

    const availableDoctors = useMemo(() => {
        if (!selectedDepartmentId) return doctors;
        return doctors.filter((doc: any) => {
            return String(doc.department_id || '').trim() === String(selectedDepartmentId).trim();
        });
    }, [doctors, selectedDepartmentId]);

    useEffect(() => {
        if (selectedDoctorId && !availableDoctors.find(d => d.id === selectedDoctorId)) {
            form.setValue('doctor_id', '');
        }
    }, [selectedDepartmentId, availableDoctors, selectedDoctorId, form]);

    return (
        <div className="space-y-8">
            <ServiceSection form={form} />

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