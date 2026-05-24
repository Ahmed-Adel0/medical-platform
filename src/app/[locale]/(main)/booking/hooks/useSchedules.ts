'use client';

import { supabaseBrowser } from '@/lib/api/client';
import { fetchSchedulesService } from '@/lib/services/schedules/fetch-schedules.service';
import { useQuery } from '@tanstack/react-query';

export interface TimeSlot {
    id: string;
    schedule_id: string;
    doctor_id: string;
    day_of_week: string;
    time: string;
    slot_duration: number;
    is_booked?: boolean;
}

const DAY_NAMES = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'] as const;

function generateTimeSlots(
    scheduleId: string,
    doctorId: string,
    dayOfWeek: string,
    startTime: string,
    endTime: string,
    slotDuration: number
): TimeSlot[] {
    const slots: TimeSlot[] = [];
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);

    let current = startHour * 60 + startMin;
    const end = endHour * 60 + endMin;

    while (current + slotDuration <= end) {
        const h = Math.floor(current / 60);
        const m = current % 60;
        const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

        slots.push({
            id: `${scheduleId}_${time}`,
            schedule_id: scheduleId,
            doctor_id: doctorId,
            day_of_week: dayOfWeek,
            time,
            slot_duration: slotDuration,
        });

        current += slotDuration;
    }

    return slots;
}

function getNextOccurrence(dayName: string): Date {
    const today = new Date();
    const todayIdx = today.getDay();
    const targetIdx = DAY_NAMES.indexOf(dayName as typeof DAY_NAMES[number]);
    if (targetIdx === -1) return today;

    let diff = targetIdx - todayIdx;
    if (diff < 0) diff += 7;

    const result = new Date(today);
    result.setDate(today.getDate() + diff);
    result.setHours(0, 0, 0, 0);
    return result;
}

function isSlotInPast(dayName: string, time: string): boolean {
    const now = new Date();
    const slotDate = getNextOccurrence(dayName);
    const [h, m] = time.split(':').map(Number);

    slotDate.setHours(h, m, 0, 0);
    return slotDate <= now;
}

export default function useSchedule(doctorId: string | undefined, appointmentDate?: string) {
    return useQuery({
        queryKey: ['schedules', doctorId, appointmentDate],
        queryFn: async () => {
            if (!doctorId) return [];

            const { data: schedules, error: schError } = await fetchSchedulesService({
                client: supabaseBrowser,
                doctorId,
            });
            if (schError) throw schError;

            let bookedTimes = new Set<string>();

            if (appointmentDate) {
                const { data: bookedSlots, error: bookError } = await supabaseBrowser
                    .from('bookings')
                    .select('time_slot')
                    .eq('doctor_id', doctorId)
                    .eq('booking_date', appointmentDate)
                    .neq('status', 'CANCELLED');

                if (!bookError && bookedSlots) {
                    bookedTimes = new Set(bookedSlots.map((b) => b.time_slot.slice(0, 5)));
                }
            }

            const allSlots: TimeSlot[] = [];

            for (const sch of (schedules as any[])) {
                const slots = generateTimeSlots(
                    sch.id,
                    sch.doctor_id,
                    sch.day_of_week,
                    sch.start_time,
                    sch.end_time,
                    sch.slot_duration
                );

                for (const slot of slots) {
                    if (isSlotInPast(slot.day_of_week, slot.time)) continue;

                    allSlots.push({
                        ...slot,
                        is_booked: appointmentDate
                            ? bookedTimes.has(slot.time.slice(0, 5))
                            : false,
                    });
                }
            }

            return allSlots;
        },
        enabled: !!doctorId,
    });
}

export { getNextOccurrence };