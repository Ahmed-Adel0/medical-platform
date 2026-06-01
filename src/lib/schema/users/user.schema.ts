import { z } from "zod";

const BaseUserFields = z.object({
    id: z.string().uuid("Invalid user ID (UUID)"),
    username: z.string().min(3, "Username must be at least 3 characters long"),
    fullName: z.string().nullable().optional(),
    email: z.string().email("Invalid email address"),
    status: z.enum(['PENDING', 'ACTIVE', 'SUSPENDED']),
    createdAt: z.coerce.date(),
    imgUrl: z.string().url("Invalid image URL").nullable().optional(),
});

export const DoctorUserSchema = BaseUserFields.extend({
    role: z.literal('DOCTOR'),
    doctorProfile: z.object({
        licenseNumber: z.string().min(1, "Medical license number is required"),
        department_id: z.string().optional().or(z.literal('')),
        specialty: z.string().min(1, "يجب اختيار قسم واحد").optional(),
        specialties: z.array(z.string()).optional(),
        experienceYears: z.number().int().min(0, "Years of experience cannot be negative"),
    }),
});

const PatientUserSchema = BaseUserFields.extend({
    role: z.literal('PATIENT'),
    patientProfile: z.object({
        phone: z.string().min(10, "Phone number must be at least 10 digits long"),
        dateOfBirth: z.string().date("Invalid date of birth").optional(),
        medicalHistory: z.array(z.string()).optional(),
    }),
});

const ResUserSchema = BaseUserFields.extend({
    role: z.literal('RECEPTIONIST'),
    receptionistProfile: z.object({
        phone: z.string().optional(),
        shift: z.enum(['MORNING', 'EVENING', 'NIGHT']),
    }),
});

const AdminUserSchema = BaseUserFields.extend({
    role: z.literal('ADMIN'),
    adminProfile: z.object({
        superAdmin: z.boolean(),
    }),
});

export const UserSchema = z.discriminatedUnion('role', [
    PatientUserSchema,
    DoctorUserSchema,
    AdminUserSchema,
    ResUserSchema,
]);


// Types
export type User = z.infer<typeof UserSchema>;
export type PatientUser = z.infer<typeof PatientUserSchema>;
export type DoctorUser = z.infer<typeof DoctorUserSchema>;
export type ResUser = z.infer<typeof ResUserSchema>;
export type AdminUser = z.infer<typeof AdminUserSchema>;