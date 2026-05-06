import { z } from 'zod'

export const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
})

export type LoginPayload = z.infer<typeof LoginSchema>


//-> will move latter
export const UserSchema = z.object({
    id: z.string(),
    username: z.string(),
    email: z.string().email(),

    firstName: z.string(),
    lastName: z.string(),

    role: z.enum(['USER', 'ADMIN', 'MODERATOR']),

    permissions: z.array(z.string()),

    status: z.enum(['PENDING', 'SUCCESS', 'ERROR']),
    verified: z.boolean(),

    authProvider: z.enum(['EMAIL', 'GOOGLE']),

    preferences: z.object({
        language: z.string(),
        darkMode: z.boolean(),
        notifications: z.object({
            email: z.boolean(),
            push: z.boolean(),
            sms: z.boolean(),
        }),
    }),

    security: z.object({
        twoFactorEnabled: z.boolean(),
        failedLoginAttempts: z.number(),
    }),

    createdAt: z.string(),
    updatedAt: z.string(),
})
export type User = z.infer<typeof UserSchema>