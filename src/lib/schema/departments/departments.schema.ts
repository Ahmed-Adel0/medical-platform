import { z } from 'zod';

export const departmentSchema = z
  .object({
    id: z.string().uuid().optional(),
    name: z.string().min(2, 'الاسم لازم يكون حرفين على الأقل'),
    description: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    manager_name: z.string().optional().nullable(),
    is_active: z.boolean().default(true).optional(),
    created_at: z.union([z.string(), z.date()]).optional(),
    updated_at: z.union([z.string(), z.date()]).optional(),
  })
  .refine(
    (data) => {
      return true;
    },
    {
      message: 'Error in working hours',
      path: ['end_time'],
    },
  );

export type Department = z.infer<typeof departmentSchema>;
