import { z } from 'zod';

export const departmentSchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(2, "The name of the specialization must be at least two letters long."),
    description: z.string().optional().nullable(),
    address: z.string().min(3).max(100).optional().nullable(),
    manager_name: z.string().optional().nullable(),
    is_active: z.boolean().default(true).optional(),

    created_at: z.union([z.string(), z.date()]).optional(),
    updated_at: z.union([z.string(), z.date()]).optional(),
}).refine((data) => {
    return true;
}, {
    message: 'Error in working hours',
    path: ['end_time'],
});

export type Department = z.infer<typeof departmentSchema>;