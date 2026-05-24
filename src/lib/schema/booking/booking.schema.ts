import { z } from 'zod'

export const bookingSchema = z.object({
    id: z.string().uuid().optional(),
    schedule_id: z.string().optional(),
    name: z.string().min(3, "errors.name_error"),
    phone: z.string().min(1, "errors.phone_error"),
    doctor_id: z.string().uuid("Must be a valid doctor UUID"),
    patient_id: z.string().uuid("Must be a valid patient UUID"),
    service: z.string().min(1, "errors.service_error"),
    time_slot: z.string().min(1, "Time slot is required"),
    appointmentDate: z.string().min(1, "errors.date_error"),
    duration: z.string().nullable().optional(),
    note: z.string().optional(),
    status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"])
})

export type SupabaseBookingSchema = z.infer<typeof bookingSchema>