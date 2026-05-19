import { z } from "zod";

// profiles
const BaseUserFields = z.object({
    id: z.string().uuid(),
    username: z.string(),
    email: z.string().email(),
    status: z.enum(['PENDING', 'ACTIVE', 'SUSPENDED']),
    createdAt: z.string().datetime(),
    imgUrl: z.string()
});

const PatientUserSchema = BaseUserFields.extend({
    role: z.literal('PATIENT'),
    patientProfile: z.object({
        dateOfBirth: z.string(),
        bloodType: z.string(),
        medicalHistory: z.array(z.string()),
    }),
});

const DoctorUserSchema = BaseUserFields.extend({
    role: z.literal('DOCTOR'),
    doctorProfile: z.object({
        licenseNumber: z.string(),
        specialty: z.string(),
        experienceYears: z.number(),
    }),
});

const ResUserSchema = BaseUserFields.extend({
    role: z.literal('RECEPTIONIST'),
});

const AdminUserSchema = BaseUserFields.extend({
    role: z.literal('ADMIN'),
});

export const UserSchema = z.discriminatedUnion('role', [
    PatientUserSchema,
    DoctorUserSchema,
    AdminUserSchema,
    ResUserSchema,
]);

export type User = z.infer<typeof UserSchema>;