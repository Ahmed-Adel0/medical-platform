'use client';
import { LoginPayload, LoginSchema } from './schemas/login.schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useLogin from './hooks/useLogin';
import GoogleBtn from '@/components/shared/auth/GoogleBtn';
import Or from '@/components/shared/auth/Or';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  Form,
} from '@/components/ui/form';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Mail, Lock, AlertCircle } from 'lucide-react';

function LoginPage() {
  const form = useForm<LoginPayload>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const { signInWithPassword, signInWithProvider, state, isLoading } =
    useLogin();
  const loading = form.formState.isSubmitting || isLoading;

  const t = useTranslations('auth.login');

  const onSubmit = async (data: LoginPayload) => {
    console.log(data);
    signInWithPassword(data);
  };

  const handleGoogleLogin = () => {
    signInWithProvider('google');
  };

  return (
    <main className="relative flex min-h-[calc(100vh-64.8px)] items-center justify-center px-4 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] start-[-10%] w-96 h-96 rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute bottom-[-20%] end-[-10%] w-96 h-96 rounded-full bg-secondary/15 blur-[140px]" />
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Card */}
        <div className="bg-card border border-border/60 rounded-3xl shadow-2xl shadow-primary/5 p-8 sm:p-10 space-y-7">

          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-2">
              <Lock className="text-primary" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{t('title')}</h1>
          </div>

          {/* Error Banner */}
          {state.status === 'error' && state.message && (
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-destructive/8 border border-destructive/20 text-destructive text-sm">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{state.message}</span>
            </div>
          )}

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Email Field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                      <Mail size={13} className="text-primary" />
                      {t('email')}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('placeholders.email')}
                        autoComplete="email"
                        className="h-11 bg-background border-border/70 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                        {...field}
                      />
                    </FormControl>
                    {form.formState.errors.email && (
                      <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                        {t(form.formState.errors.email.message as any)}
                      </p>
                    )}
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                      <Lock size={13} className="text-primary" />
                      {t('password')}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={t('placeholders.password')}
                        autoComplete="current-password"
                        className="h-11 bg-background border-border/70 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                        {...field}
                      />
                    </FormControl>
                    {form.formState.errors.password && (
                      <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                        <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                        {t(form.formState.errors.password.message as any)}
                      </p>
                    )}
                  </FormItem>
                )}
              />

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary hover:underline underline-offset-4 transition-colors"
                >
                  {t('forget-password')}
                </Link>
              </div>

              <Button
                className="w-full h-11 font-bold rounded-xl bg-gradient-to-r from-primary to-[#0ea5e9] hover:opacity-90 shadow-md shadow-primary/20 transition-all duration-200 hover:scale-[1.01] disabled:opacity-50 disabled:scale-100"
                type="submit"
                disabled={loading}
              >
                {loading ? t('status.loading') : t('submit')}
              </Button>
            </form>
          </Form>

          <Or />
          <GoogleBtn disabled={loading} onClick={handleGoogleLogin} />

          <p className="text-center text-sm text-muted-foreground pt-2 border-t border-border">
            {t('noAccount') + ' '}
            <Link href="/register" className="text-primary font-semibold hover:underline underline-offset-4">
              {t('signup')}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
