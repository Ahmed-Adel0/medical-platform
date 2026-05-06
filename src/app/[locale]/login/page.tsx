'use client'
import { LoginPayload, LoginSchema } from './schemas/login.schema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import useLogin from './hooks/useLogin'
import GoogleBtn from '../../../components/shared/auth/GoogleBtn'
import Or from '../../../components/shared/auth/Or'
import { FormControl, FormField, FormItem, FormLabel, FormMessage, Form } from '@/components/ui/form'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

function LoginPage() {
    const form = useForm<LoginPayload>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    const { signInWithPassword, signInWithProvider, state, isLoading } = useLogin()
    const loading = form.formState.isSubmitting || isLoading

    const t = useTranslations('auth.login')

    const onSubmit = async (data: LoginPayload) => {
        console.log(data)
        signInWithPassword(data)
    }

    const handleGoogleLogin = () => {
        signInWithProvider('google')
    };

    return (
        <main className='flex justify-center items-center min-h-[calc(100vh-64.8px)] sm:px-0 px-6'>
            <section className="w-full max-w-sm mx-auto flex flex-col justify-center">
                <div className="space-y-5">
                    <h1 className="text-center text-2xl font-semibold">{t('title')}</h1>

                    {state.status === 'error' && state.message && (
                        <p className="text-red-500 text-sm text-center">{state.message}</p>
                    )}

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                            {/* Email Field */}
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-600">{t('email')}</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder={t('placeholders.email')}
                                                autoComplete="email"
                                                {...field}
                                            />
                                        </FormControl>
                                        {form.formState.errors.email && (
                                            <p className="text-red-500 text-sm">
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
                                        <FormLabel className="text-gray-600">{t('password')}</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder={t('placeholders.password')}
                                                autoComplete="current-password"
                                                {...field}
                                            />
                                        </FormControl>
                                        {form.formState.errors.password && (
                                            <p className="text-red-500 text-sm">
                                                {t(form.formState.errors.password.message as any)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            <Button
                                className="w-full mt-2 cursor-pointer disabled:opacity-50"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? t('status.loading') : t('submit')}
                            </Button>
                        </form>
                    </Form>

                    <Or />
                    <GoogleBtn disabled={loading} onClick={handleGoogleLogin} />

                    <p className="text-center text-sm text-gray-600">
                        {t('noAccount') + ' '}
                        <Link href='/register' className="text-blue-600 hover:underline">
                            {t('signup')}
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    )
}

export default LoginPage