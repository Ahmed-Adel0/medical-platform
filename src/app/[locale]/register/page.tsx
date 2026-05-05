'use client'
import { useTranslations } from 'next-intl'
import { registerDefaultValues, registerPayload, registerSchema } from './schema/register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'
import Or from '@/components/shared/auth/Or'
import GoogleBtn from '@/components/shared/auth/GoogleBtn'
import useRegister from './hooks/useRegister'
import { Link } from '@/i18n/navigation'

function page() {
    const t = useTranslations('auth.register')
    const { signUpWithPassword, signUpWithProvider, isLoading } = useRegister()
    const form = useForm<registerPayload>({
        resolver: zodResolver(registerSchema),
        defaultValues: registerDefaultValues,
    })

    const loading = form.formState.isSubmitting || isLoading

    const onSubmit = async (data: registerPayload) => {
        signUpWithPassword(data)
        console.log(data)
    }

    const handleGoogleLogin = () => {
        signUpWithProvider('google')
    };

    return (
        <main className='flex justify-center items-center min-h-[calc(100vh-64.8px)] sm:px-0 px-6'>
            <section className="w-full max-w-sm mx-auto flex flex-col justify-center">
                <div className="space-y-5">
                    <h1 className="text-center text-2xl font-semibold">{t('title')}</h1>

                    {/* body of form */}
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <div className='grid grid-cols-2 gap-2'>
                                {/* FullName */}
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-foreground'>{t('fullName')}</FormLabel>
                                            <FormControl>
                                                <Input {...field} placeholder={t('placeholders.fullName')} />
                                            </FormControl>
                                            {form.formState.errors.fullName && (
                                                <p className="text-red-500 text-sm">
                                                    {t(`errors.${form.formState.errors.fullName.message as any}`)}
                                                </p>
                                            )}
                                        </FormItem>
                                    )}
                                />

                                {/* Phone */}
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-foreground'>{t('phone')}</FormLabel>
                                            <FormControl>
                                                <Input {...field} placeholder={t('placeholders.phone')} />
                                            </FormControl>
                                            {form.formState.errors.phone && (
                                                <p className="text-red-500 text-sm">
                                                    {t(`errors.${form.formState.errors.phone.message as any}`)}
                                                </p>
                                            )}
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Email */}
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='text-foreground'>{t('email')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder={t('placeholders.email')} />
                                        </FormControl>
                                        {form.formState.errors.email && (
                                            <p className="text-red-500 text-sm">
                                                {t(`errors.${form.formState.errors.email.message as any}`)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            {/* Password */}
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='text-foreground'>{t('password')}</FormLabel>
                                        <FormControl>
                                            <Input type="password" {...field} placeholder={t('placeholders.password')} />
                                        </FormControl>
                                        {form.formState.errors.password && (
                                            <p className="text-red-500 text-sm">
                                                {t(`errors.${form.formState.errors.password.message as any}`)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='text-foreground'>{t('confirmPassword')}</FormLabel>
                                        <FormControl>
                                            <Input type="password" {...field} placeholder={t('placeholders.confirmPassword')} />
                                        </FormControl>
                                        {form.formState.errors.confirmPassword && (
                                            <p className="text-red-500 text-sm">
                                                {t(`errors.${form.formState.errors.confirmPassword.message as any}`)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? t('loading') : t('submit')}
                            </Button>
                            <Or />
                            <GoogleBtn disabled={loading} onClick={handleGoogleLogin} />
                            <p className="text-center text-sm text-gray-600">
                                {t('haveAccount') + ' '}
                                <Link href='/login' className="text-blue-600 hover:underline">
                                    {t('login')}
                                </Link>
                            </p>
                        </form>
                    </Form>
                </div>
            </section>
        </main>
    )
}

export default page
