'use client';

import { FormField, FormItem } from '@/components/ui/form';
import { CalendarDays, Clock, Check } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { BookingType } from '../schemas/booking.inputs.schema';
import { TimeSlot } from '../hooks/useSchedules';

interface ScheduleSectionProps {
    form: UseFormReturn<BookingType>;
    slots: TimeSlot[];
    selectedDoctorId: string | undefined;
    selectedDayTab: string;
    setSelectedDayTab: (day: string) => void;
    getActualDateString: (dayName: string) => string;
    daysMapping: Record<string, string>;
    daysOfWeekNames: string[];
}

export function ScheduleSection({
    form,
    slots,
    selectedDoctorId,
    selectedDayTab,
    setSelectedDayTab,
    getActualDateString,
    daysMapping,
    daysOfWeekNames,
}: ScheduleSectionProps) {
    const now = new Date();
    const currentDayIndex = now.getDay();
    const currentTimeMinutes = now.getHours() * 60 + now.getMinutes();

    const validSlots = slots.filter((slot) => {
        if (!selectedDoctorId) return false;

        const slotDayIndex = daysOfWeekNames.indexOf(slot.day_of_week);
        if (slotDayIndex === -1 || slotDayIndex < currentDayIndex) return false;

        if (slotDayIndex === currentDayIndex) {
            const [slotHour, slotMin] = slot.time.split(':').map(Number);
            const slotMinutes = slotHour * 60 + slotMin;
            if (slotMinutes <= currentTimeMinutes) return false;
        }

        return true;
    });

    const uniqueDays = Array.from(new Set(validSlots.map((s) => s.day_of_week))).sort(
        (a, b) => daysOfWeekNames.indexOf(a) - daysOfWeekNames.indexOf(b)
    );

    const daySlots = validSlots
        .filter((s) => s.day_of_week === selectedDayTab)
        .sort((a, b) => a.time.localeCompare(b.time));

    return (
        <div className="space-y-4">
            <h3 className="flex items-center gap-2.5 text-sm font-semibold text-foreground border-b pb-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20">
                    <CalendarDays size={15} />
                </span>
                اختيار الموعد المتاح
            </h3>

            <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem className="space-y-4">
                        {selectedDoctorId && uniqueDays.length > 0 && (
                            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-border/40 w-full">
                                {uniqueDays.map((dayName) => {
                                    const isSelected = selectedDayTab === dayName;
                                    const count = validSlots.filter((s) => s.day_of_week === dayName).length;
                                    return (
                                        <button
                                            key={dayName}
                                            type="button"
                                            onClick={() => {
                                                setSelectedDayTab(dayName);
                                                form.setValue('appointmentDate', getActualDateString(dayName));
                                                field.onChange('');
                                            }}
                                            className={`flex gap-1 px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-all 
                                                ${isSelected
                                                    ? 'bg-primary text-primary-foreground border-primary'
                                                    : 'bg-background hover:bg-muted text-muted-foreground border-border/80'
                                                }`}
                                        >
                                            <span
                                                className={`px-1.5 py-0.5 rounded-full text-[10px] ${isSelected ? 'bg-primary-foreground/20' : 'bg-secondary'
                                                    }`}
                                            >
                                                {count}
                                            </span>
                                            {daysMapping[dayName]}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        <div className="flex flex-col gap-2 w-full">
                            {!selectedDoctorId ? (
                                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                                    برجاء اختيار الطبيب أولاً لعرض المواعيد.
                                </div>
                            ) : uniqueDays.length === 0 ? (
                                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                                    لا توجد مواعيد متاحة هذا الأسبوع.
                                </div>
                            ) : !selectedDayTab ? (
                                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                                    اختر يوماً من الأعلى لعرض المواعيد المتاحة.
                                </div>
                            ) : daySlots.length === 0 ? (
                                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                                    لا توجد مواعيد متاحة في هذا اليوم.
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    {daySlots.map((slot) => {
                                        const isSelected = field.value === slot.id;
                                        // التأكد من أن isBooked قيمة منطقية صريحة
                                        const isBooked = !!slot.is_booked;

                                        return (
                                            <button
                                                key={slot.id}
                                                type="button"
                                                // الحماية 1: تعطيل الزر تماماً
                                                disabled={isBooked}
                                                onClick={() => {
                                                    // الحماية 2: التحقق الصارم قبل التنفيذ
                                                    if (isBooked) {
                                                        console.error("محاولة حجز موعد محجوز!");
                                                        return;
                                                    }

                                                    field.onChange(slot.id);
                                                    form.setValue('time_slot', slot.time);
                                                }}
                                                className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border
                ${isBooked
                                                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                                                        : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300 shadow-sm'
                                                    }
                ${isSelected && !isBooked ? 'ring-2 ring-blue-500 bg-blue-50 border-blue-500' : ''}
            `}
                                            >
                                                {slot.time}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {form.formState.errors.date && (
                            <p className="text-xs text-destructive mt-1">
                                {form.formState.errors.date.message}
                            </p>
                        )}
                    </FormItem>
                )}
            />
        </div>
    );
}