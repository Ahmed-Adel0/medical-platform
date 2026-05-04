import { z } from 'zod';
import { Translations } from '../types/global';

export const testimonialSchema = (t: Translations) =>
  z.object({
    name: z
      .string()
      .min(3, t('validation.username-min-required'))
      .nonempty(t('validation.username-required'))
      .regex(
        /^[A-Za-z]+(?:\s[A-Za-z]+){0,2}$/,
        t('validation.username-regex-required'),
      ),

    rating: z.number(),

    message: z.string().nonempty(t('validation.message-required')),
  });

export type TestimonialFormFields = z.infer<
  ReturnType<typeof testimonialSchema>
>;
