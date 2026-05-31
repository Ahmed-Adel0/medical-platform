import { z } from 'zod';

export const serviceSchema = z.object({
  name: z.string().min(2, { message: 'min_name' }),
  description: z
    .string()
    .min(5, { message: 'min_description' })
    .optional()
    .nullable(),
  icon: z.string().optional().nullable(),
  price: z.coerce
    .number()
    .nonnegative({ message: 'positive_price' })
    .optional()
    .nullable(),
  duration_minutes: z.coerce
    .number()
    .int()
    .positive({ message: 'positive_duration' })
    .optional()
    .nullable(),
  departmentId: z.string().optional().nullable(),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
