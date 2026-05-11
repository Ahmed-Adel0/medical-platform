'use client';

import React, { useContext } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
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

export default function ForgotPasswordForm({
  setStep,
}: ForgotPasswordFormProps) {
  // Translation
  const t = useTranslations('auth');

  // Context
  const { emailState } = useContext(UserEmail)!;

  //   !todo Replace with API states when backend integration is ready
  const error = null;
  const isPending = false;

  // Form
  const form = useForm<ForgotPasswordFormFields>({
    mode: 'all',
    resolver: zodResolver(forgotSchema(t)),
    defaultValues: {
      email: '',
    },
  });

  // Function
  const onsubmit: SubmitHandler<ForgotPasswordFormFields> = (data) => {
    emailState(data.email);
    console.log(data);
      toast.success(t('verifyPassword.otp-sent'), {
      duration: 3000,
    });
    setStep(FORGOT_PASSWORD_STEPS.verify);
  };

  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-6">
      {/* Title Part */}
      <div className="flex flex-col border-b-2 border-zinc-200 dark:border-zinc-600">
        <h1 className="text-xl font-semibold text-zinc-800 capitalize sm:text-2xl dark:text-zinc-50">
          {t('forget-password.forgot-password')}
        </h1>
        <p className="pb-3 text-sm font-normal text-zinc-800 first-letter:capitalize sm:text-base dark:text-zinc-50">
          {t('forget-password.forget-text')}
        </p>
      </div>

      <Form {...form}>
        {/*Form */}
        <form
          onSubmit={form.handleSubmit(onsubmit)}
          className="flex flex-col justify-center"
        >
          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-800 dark:text-zinc-50">
                  {t('forget-password.form.email.label')}
                </FormLabel>

                {/* Field */}
                <FormControl>
                  {/* Input */}
                  <Input
                    {...field}
                    placeholder={t('forget-password.form.email.placeholder')}
                    className="w-full text-black placeholder:text-zinc-400 dark:text-zinc-50"
                  />
                </FormControl>

                {/* Feedback */}
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Submit Button */}
          <SubmitButton
            error={error}
            isSubmitting={form.formState.isSubmitting}
            isValid={form.formState.isValid}
            isPending={isPending}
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
