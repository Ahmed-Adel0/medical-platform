import { z } from 'zod'

const today = () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
};

export const bookingSchema = z.object({
    name: z.string().min(3, "name_error"),
    phone: z.string().min(1, "phone_error"),
    doctor_id: z.string().min(1, "Please select a doctor"),
    service: z.string().min(1, "service_error"),
    date: z.string().min(1, "date_error"),
    time_slot: z.string().optional(),
    appointmentDate: z
        .string()
        .min(1, "errors.date_error")
        .regex(/^\d{4}-\d{2}-\d{2}$/, "errors.appointment_date_error")
        .refine((val) => {
            const selected = new Date(val);
            selected.setHours(0, 0, 0, 0);
            return selected >= today();
        }, "لا يمكن الحجز في تاريخ سابق"),
    note: z.string().optional(),
})

export type BookingType = z.infer<typeof bookingSchema>