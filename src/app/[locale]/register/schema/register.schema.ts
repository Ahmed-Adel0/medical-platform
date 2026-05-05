import { z } from 'zod'

export const registerSchema = z.object({
    fullName: z
        .string()
        .min(3, 'Full name must be at least 3 characters')
        .max(50, 'Full name is too long'),

    email: z
        .email('Invalid email address'),

    phone: z
        .string()
        .min(11, 'Phone number is invalid'),

    password: z
        .string()
        .min(8, 'Password must be at least 8 characters'),

    confirmPassword: z
        .string(),

    role: z.enum(['patient', 'doctor']),
})
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    })

export type registerPayload = z.infer<typeof registerSchema>

export const registerDefaultValues: registerPayload = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
}