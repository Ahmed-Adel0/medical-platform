import { z } from 'zod';

// ─── Service Form Schema ───────────────────────────────────────────────────────
export const serviceSchema = z.object({
    name: z.string().min(2, { message: 'min_name' }),
    price: z.coerce
        .number()
        .positive({ message: 'positive_price' }),
    duration_minutes: z.coerce
        .number()
        .int()
        .positive({ message: 'positive_duration' }),
    departmentId: z.string().min(1, { message: 'required_department' }),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
