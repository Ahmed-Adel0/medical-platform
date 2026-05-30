import { z } from 'zod';
import { Translations } from '@/lib/types/global';

export const testimonialSchema = (t: Translations) =>
  z.object({
    id: z.string().uuid().optional(),

    name: z
      .string()
      .min(3, t('validation.username-min-required'))
      .nonempty(t('validation.username-required'))
      .regex(
        /^[\p{L}]+(?:\s[\p{L}]+){0,2}$/u,
        t('validation.username-regex-required'),
      ),

    rating: z
      .number()
      .int()
      .min(1, t('validation.rating-required'))
      .max(5, t('validation.rating-required')),
    status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional().default("PENDING"),
    message: z.string().nonempty(t('validation.message-required')),
  });

export type TestimonialFormFields = z.infer<
  ReturnType<typeof testimonialSchema>
>;
