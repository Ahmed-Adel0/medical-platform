'use client';

import React, { useContext } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { SubmitHandler, useForm } from 'react-hook-form';
import SubmitButton from '@/components/shared/submit-button';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { UserEmail } from '@/components/providers/app/forget-password/email-provider';
import { FORGOT_PASSWORD_STEPS } from '@/lib/constants/forgot.constant';
import { ForgotPasswordFormProps } from '@/lib/types/forgot-password/forgot-password';
import { VerifyResetFields } from '@/lib/types/forgot-password/verify';
import { verifySchema } from '@/lib/schema/forgot-password/verify-password';
import InputOTPWithResendTimerDemo from './input-otp-timer';

// 👇 import your new component

export default function VerifyPasswordForm({
  setStep,
}: ForgotPasswordFormProps) {
  // Translations
  const t = useTranslations('auth');

  // Context
  const { email } = useContext(UserEmail)!;

  // TODO: backend states
  const error = null;
  const isPending = false;

  // Form
  const form = useForm<VerifyResetFields>({
    resolver: zodResolver(verifySchema(t)),
    defaultValues: {
      resetCode: '',
    },
  });

  // Submit
  const onsubmit: SubmitHandler<VerifyResetFields> = (values) => {
    console.log(values);

    setStep(FORGOT_PASSWORD_STEPS.reset);
  };

  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-6 ">
      {/* Header */}
      <div className="flex flex-col border-b border-zinc-200 pb-3 dark:border-zinc-700">
        <h1 className="text-xl font-semibold dark:text-zinc-50">
          {t('verifyPassword.title')}
        </h1>

        <p className="text-sm dark:text-zinc-50">
          {t('verifyPassword.description')} {email}{' '}
          <Button
            className="w-auto p-0 text-blue-700"
            type="button"
            variant="link"
            onClick={() => setStep(FORGOT_PASSWORD_STEPS.email)}
          >
            {t('verifyPassword.edit')}
          </Button>
        </p>
      </div>

      {/* Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onsubmit)}>
          <FormField
            control={form.control}
            name="resetCode"
            render={({ field }) => (
              <FormItem>
                {/* 👇 HERE IS THE MAGIC */}
                <InputOTPWithResendTimerDemo
                  value={field.value}
                  onChange={(value) =>
                    /^\d*$/.test(value) && field.onChange(value)
                  }
                  onBlur={field.onBlur}
                />

                <FormMessage className='text-center' />
              </FormItem>
            )}
          />

          {/* Submit */}
          <SubmitButton
            isSubmitting={form.formState.isSubmitting}
            isValid={form.formState.isValid}
            error={error}
            isPending={isPending}
            text="auth.verifyPassword.submit"
            loading="auth.verifyPassword.loading"
          />
        </form>
      </Form>
    </section>
  );
}
