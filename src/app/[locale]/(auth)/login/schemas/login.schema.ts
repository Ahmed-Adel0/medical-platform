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

export interface User {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    permissions: string[];
    status: string;
    verified: boolean;
    authProvider: string;
    preferences: {
        language: string;
        darkMode: boolean;
        notifications: {
            email: boolean;
            push: boolean;
            sms: boolean;
        };
    };
    security: {
        twoFactorEnabled: boolean;
        failedLoginAttempts: number;
    };
    createdAt: string;
    updatedAt: string;
}