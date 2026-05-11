'use client';

import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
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
import {
  ResetPasswordFormFields,
  resetSchema,
} from '@/lib/schema/forgot-password/reset-password';
import { zodResolver } from '@hookform/resolvers/zod';
import SubmitButton from '@/components/shared/submit-button';
import { useRouter } from '@/i18n/navigation';

export default function ResetPasswordForm() {
  // Translation
  const t = useTranslations('auth');

  // Navigation
  const router = useRouter();

  // Form
  const form = useForm({
    mode: 'all',
    resolver: zodResolver(resetSchema(t)),
    defaultValues: {
      confirmPassword: '',
      newPassword: '',
    },
  });

  //   !todo Replace with API states when backend integration is ready
  const error = null;
  const isPending = false;

  // Function
  const onsubmit: SubmitHandler<ResetPasswordFormFields> = (data) => {
    console.log(data);
    router.push('/login');
  };

  return (
    <section className="flex w-full flex-1 flex-col justify-center gap-6">
      {/* Title Part */}
      <div className="flex flex-col border-b border-zinc-200">
        <h1 className="text-xl font-semibold text-zinc-800 first-letter:uppercase sm:text-2xl dark:text-zinc-50">
          {t('reset-password.create-new-password')}
        </h1>
        <p className="pb-3 text-sm font-normal text-zinc-800 first-letter:capitalize sm:text-base dark:text-zinc-50">
          {t('reset-password.reset-text')}
        </p>
      </div>

      {/* Form  */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onsubmit)}>
          <div className="space-y-3">
            {/* Password Field */}
            <FormField
              name="newPassword"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-800 dark:text-zinc-50">
                    {t('reset-password.form.password.old-password')}
                  </FormLabel>
                  {/* Field */}
                  <FormControl>
                    {/* Input */}
                    <Input
                      {...field}
                      type="password"
                      placeholder={'********'}
                      className="w-full text-black placeholder:text-zinc-400 dark:text-zinc-50"
                    />
                  </FormControl>

                  {/* Feedback */}
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* New Password Field */}
            <FormField
              name="confirmPassword"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-800 dark:text-zinc-50">
                    {t('reset-password.form.password.new-password')}
                  </FormLabel>
                  {/* Field */}
                  <FormControl>
                    {/* Input */}

                    <Input
                      {...field}
                      type="password"
                      placeholder={'********'}
                      className="w-full text-black placeholder:text-zinc-400 dark:text-zinc-50"
                    />

                    {/* Toggle Password Button */}
                  </FormControl>

                  {/* Feedback */}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Submit Button */}
          <SubmitButton
            isSubmitting={form.formState.isSubmitting}
            isValid={form.formState.isValid}
            text="auth.reset-password.form.submit.reset"
            error={error}
            isPending={isPending}
            loading="auth.forget-password.form.submit.loading"
          />
        </form>
      </Form>
    </section>
  );
}
