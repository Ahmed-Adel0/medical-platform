'use client'
import { useTranslations } from 'next-intl'
import {
    registerDefaultValues,
    registerPayload,
    registerSchema
} from './schema/register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import Or from '@/components/shared/auth/Or'
import GoogleBtn from '@/components/shared/auth/GoogleBtn'
import useRegister from './hooks/useRegister'
import { Link } from '@/i18n/navigation'
import { registerFields } from './data/inputs'
import FormComponent from './_components/FormComponent'
import { Form } from '@/components/ui/form'
import { UserPlus } from 'lucide-react'

function RegisterPage() {
    const t = useTranslations('auth.register')
    const {
        signUpWithPassword,
        signUpWithProvider,
        isLoading
    } = useRegister()
    const form = useForm<registerPayload>({
        resolver: zodResolver(registerSchema),
        defaultValues: registerDefaultValues,
    })
    const loading = form.formState.isSubmitting || isLoading
    const onSubmit = async (data: registerPayload) => {
        await signUpWithPassword(data)
    }
    const handleGoogleRegister = () => {
        signUpWithProvider('google')
    }
    const getError = (error?: string) => {
        if (!error) return ''
        return t(`errors.${error}` as any)
    }

    return (
        <main className="relative flex justify-center items-center min-h-[calc(100vh-64.8px)] px-4 py-8 overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-20%] end-[-10%] w-96 h-96 rounded-full bg-primary/8 blur-[140px]" />
                <div className="absolute bottom-[-20%] start-[-10%] w-96 h-96 rounded-full bg-secondary/15 blur-[140px]" />
            </div>

            <section className="relative z-10 w-full max-w-md mx-auto flex flex-col justify-center">
                {/* Card */}
                <div className="bg-card border border-border/60 rounded-3xl shadow-2xl shadow-primary/5 p-8 sm:p-10 space-y-7">

                    {/* Header */}
                    <div className="text-center space-y-2">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-2">
                            <UserPlus className="text-primary" size={24} />
                        </div>
                        <h1 className="text-2xl font-bold text-foreground">
                            {t('title')}
                        </h1>
                    </div>

                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-5'
                        >
                            {/* GRID FIELDS */}
                            <div className="grid grid-cols-2 gap-3">
                                {registerFields(t).map((field) => (
                                    <div
                                        key={field.name}
                                        className={field.col === 'full' ? 'col-span-2' : 'col-span-1'}
                                    >
                                        <FormComponent
                                            control={form.control}
                                            name={field.name}
                                            label={field.label}
                                            type={field.type}
                                            placeholder={field.placeholder}
                                            error={form.formState.errors[field.name]?.message as string}
                                            getError={getError}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* SUBMIT */}
                            <Button
                                type='submit'
                                className='w-full h-11 font-bold rounded-xl bg-gradient-to-r from-primary to-[#0ea5e9] hover:opacity-90 shadow-md shadow-primary/20 transition-all duration-200 hover:scale-[1.01]'
                                disabled={loading}
                            >
                                {loading ? t('loading') : t('submit')}
                            </Button>

                            <Or />

                            <GoogleBtn
                                disabled={loading}
                                onClick={handleGoogleRegister}
                            />

                            <p className='text-center text-sm text-muted-foreground pt-2 border-t border-border'>
                                {t('haveAccount')}{' '}
                                <Link
                                    href='/login'
                                    className='text-primary font-semibold hover:underline underline-offset-4'
                                >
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

export default RegisterPage