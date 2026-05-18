// schemas/doctor.schema.ts
import { z } from "zod"

export const DoctorSchema = z.object({
    userId: z.string().uuid(),

    specialization: z.string().min(2),

    licenseNumber: z.string(),

    yearsOfExperience: z.number().min(0),

    clinicName: z.string().optional(),

    department: z.string().optional(),

    workingHours: z.array(
        z.object({
            day: z.string(),
            from: z.string(),
            to: z.string(),
        })
    ),

    consultationFee: z.number().min(0).optional(),

    rating: z.number().min(0).max(5).optional(),

    verified: z.boolean().default(false),

    createdAt: z.string(),
    updatedAt: z.string(),
})

export type Doctor = z.infer<typeof DoctorSchema>