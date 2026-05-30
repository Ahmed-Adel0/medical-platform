'use client';

import React, { useContext } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ForgotPasswordFormProps } from '@/lib/types/forgot-password/forgot-password';
import { FORGOT_PASSWORD_STEPS } from '@/lib/constants/forgot.constant';
import {
  ForgotPasswordFormFields,
  forgotSchema,
} from '@/lib/schema/forgot-password/forgot-password';
import SubmitButton from '@/components/shared/submit-button';
import { UserEmail } from '@/components/providers/app/forget-password/email-provider';
import { toast } from 'sonner';
import { supabaseBrowser } from '@/lib/api/client';

export default function ForgotPasswordForm({
  setStep,
}: ForgotPasswordFormProps) {
  const t = useTranslations('auth');
  const { emailState } = useContext(UserEmail)!;

  const form = useForm<ForgotPasswordFormFields>({
    mode: 'all',
    resolver: zodResolver(forgotSchema(t)),
    defaultValues: { email: '' },
  });

  const locale = useLocale();

  const onsubmit: SubmitHandler<ForgotPasswordFormFields> = async (data) => {
    // بعت reset email حقيقي لـ Supabase
    const { error } = await supabaseBrowser.auth.resetPasswordForEmail(
      data.email,
      {
        redirectTo: `${window.location.origin}/auth/callback?next=/${locale}/reset-password`,
      },
    );

    if (error) {
      toast.error(error.message);
      return;
    }

    emailState(data.email);
    toast.success(t('verifyPassword.otp-sent'), { duration: 3000 });
    setStep(FORGOT_PASSWORD_STEPS.verify);
  };

  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-6">
      <div className="flex flex-col border-b-2 border-zinc-200 dark:border-zinc-600">
        <h1 className="text-xl font-semibold text-zinc-800 capitalize sm:text-2xl dark:text-zinc-50">
          {t('forget-password.forgot-password')}
        </h1>
        <p className="pb-3 text-sm font-normal text-zinc-800 first-letter:capitalize sm:text-base dark:text-zinc-50">
          {t('forget-password.forget-text')}
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onsubmit)}
          className="flex flex-col justify-center"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-800 dark:text-zinc-50">
                  {t('forget-password.form.email.label')}
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={t('forget-password.form.email.placeholder')}
                    className="w-full text-black placeholder:text-zinc-400 dark:text-zinc-50"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <SubmitButton
            error={null}
            isSubmitting={form.formState.isSubmitting}
            isValid={form.formState.isValid}
            isPending={form.formState.isSubmitting}
            loading="forget-password.form.submit.loading"
            text="auth.forget-password.form.submit.continue"
            title="auth.forget-password.form.submit.no-account"
            link="/register"
          />
        </form>
      </Form>
    </section>
  );
}
