import { z } from 'zod'

export const registerSchema = z.object({
    fullName: z
        .string()
        .min(3, 'fullName_error'),

    email: z
        .string()
        .email('email_error'),

    phone: z
        .string()
        .min(11, 'phone_error'),

    password: z
        .string()
        .min(9, 'password_error'),

    confirmPassword: z
        .string(),

    role: z.enum(['PATIENT', 'DOCTOR', 'ADMIN', 'RECEPTIONIST']),
})
    .refine((data) => data.password === data.confirmPassword, {
        message: 'confirmPassword_error',
        path: ['confirmPassword'],
    })

export type registerPayload = z.infer<typeof registerSchema>

export const registerDefaultValues: registerPayload = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'RECEPTIONIST', //-> default
}