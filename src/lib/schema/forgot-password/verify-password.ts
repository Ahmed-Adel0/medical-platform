import { Translations } from '@/lib/types/global';
import { z } from 'zod';

export const verifySchema = (t: Translations) =>
  z.object({
    resetCode: z
      .string()
      .nonempty(t('reset-password.form.schema.password-required'))
      .length(6, t('verifyPassword.empty')),
  });

export type VerifyCodeSchemaType = z.infer<typeof verifySchema>;
