import { z } from 'zod';

export const DayOfWeekEnum = z.enum([
    'SUNDAY',
    'MONDAY',
    'TUESDAY',
    'WEDNESDAY',
    'THURSDAY',
    'FRIDAY',
    'SATURDAY'
]);

export const doctorScheduleSchema = z.object({
    id: z.string().uuid().optional(),

    doctor_id: z.string().uuid({ message: 'Must be a valid doctor UUID' }),

    day_of_week: DayOfWeekEnum,

    start_time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)(:([0-5]\d))?$/, {
        message: 'Start time must be in HH:mm or HH:mm:ss format',
    }),

    end_time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)(:([0-5]\d))?$/, {
        message: 'End time must be in HH:mm or HH:mm:ss format',
    }),

    slot_duration: z
        .number()
        .int()
        .min(5, { message: 'Slot duration must be at least 5 minutes' })
        .default(30),

    is_active: z.boolean().default(true),
    created_at: z.date().optional(),
    updated_at: z.date().optional(),
}).refine((data) => {
    if (data.start_time && data.end_time) {
        return data.end_time > data.start_time;
    }
    return true;
}, {
    message: 'End time must be after start time',
    path: ['end_time'],
});

export type DoctorSchedule = z.infer<typeof doctorScheduleSchema>;