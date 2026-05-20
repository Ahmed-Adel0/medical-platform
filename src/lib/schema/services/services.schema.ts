import { z } from "zod";

export const medicalServiceSchema = z.object({
    id: z.string().uuid().optional(),

    name: z.string().min(3, "name must be at least 3 characters"),

    price: z.number().positive("Price must be a positive number"),

    durationMinutes: z.number()
        .int()
        .min(5, "Duration cannot be less than 5 minutes")
        .default(30),

    isActive: z.boolean().default(true),
    createdAt: z.coerce.date().optional(),
});

export type MedicalService = z.infer<typeof medicalServiceSchema>;