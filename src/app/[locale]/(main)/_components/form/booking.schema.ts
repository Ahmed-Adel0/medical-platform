import z from "zod"

export const bookingSchema = z.object({
    name: z.string().min(3, { message: 'errors.name_error' }),
    email: z
        .string()
        .email({ message: 'errors.email_error' }),

    phone: z
        .string()
        .min(11, { message: 'errors.phone_error' }),

    service: z
        .string()
        .min(1, { message: 'errors.service_error' }),

    date: z.string(),
    time: z.string(),
    note: z.string()
})

export type BookingType = z.infer<typeof bookingSchema>