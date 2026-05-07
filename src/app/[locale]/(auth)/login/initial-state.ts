import { User } from "./schemas/login.schema";

export const initialUserState: User = {
    id: "",
    username: "",
    email: "",

    firstName: "",
    lastName: "",

    role: "USER",
    permissions: [],

    status: "PENDING",
    verified: false,

    authProvider: "EMAIL",

    preferences: {
        language: "ar",
        darkMode: false,
        notifications: {
            email: false,
            push: false,
            sms: false,
        },
    },

    security: {
        twoFactorEnabled: false,
        failedLoginAttempts: 0,
    },

    createdAt: "",
    updatedAt: "",
};