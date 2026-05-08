import { User } from "./schemas/login.schema";

export const mockUser: User = {
    id: 'user_1',
    username: 'ahmed_dev',
    email: 'ahmed.dev@example.com',

    firstName: 'Ahmed',
    lastName: 'Hassan',

    role: 'USER',

    permissions: ['read:profile', 'edit:profile'],

    status: 'SUCCESS',
    verified: true,

    authProvider: 'EMAIL',

    preferences: {
        language: 'ar',
        darkMode: true,
        notifications: {
            email: true,
            push: true,
            sms: false,
        },
    },

    security: {
        twoFactorEnabled: false,
        failedLoginAttempts: 0,
    },

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}