import { z } from 'zod'

export const bookingSchema = z.object({
    name: z
        .string()
        .min(3, 'errors.name_error'),

    email: z
        .string()
        .email('errors.email_error'),

    phone: z.string().regex(
        /^01[0125][0-9]{8}$/,
        'errors.phone_error',
    ),

    service: z
        .array(z.string())
        .min(1, 'errors.service_error'),

    date: z
        .string()
        .min(1, 'errors.date_error'),

    time: z
        .string()
        .min(1, 'errors.time_error'),

    note: z.string().optional(),
})

export type BookingType = z.infer<typeof bookingSchema>