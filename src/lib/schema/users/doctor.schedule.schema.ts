import { z } from "zod";

export const doctorScheduleSchema = z.object({
    id: z.string().uuid("Invalid schedule ID").optional(),
    doctor_id: z.string().uuid("Invalid doctor ID"),

    dayOfWeek: z.enum([
        'SUNDAY',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY'
    ]),

    startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid start time format (HH:MM)"),
    endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid end time format (HH:MM)"),
    slotDuration: z.number().int().min(5, "Slot duration must be at least 5 minutes").default(30),
    isActive: z.boolean().default(true),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
}).refine((data) => {
    const [startHour, startMin] = data.startTime.split(":").map(Number);
    const [endHour, endMin] = data.endTime.split(":").map(Number);

    const startTotalMinutes = startHour * 60 + startMin;
    const endTotalMinutes = endHour * 60 + endMin;

    return endTotalMinutes > startTotalMinutes;
}, {
    message: "End time must be later than start time",
    path: ["endTime"],
});

export type DoctorSchedule = z.infer<typeof doctorScheduleSchema>;