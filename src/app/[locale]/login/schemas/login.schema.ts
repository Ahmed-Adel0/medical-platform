import { z } from 'zod'

export const LoginSchema = z.object({
    email: z
        .string()
        .email({ message: 'errors.email_error' }),

    password: z
        .string()
        .min(6, { message: 'errors.password_error' }),
})

export type LoginPayload = z.infer<typeof LoginSchema>