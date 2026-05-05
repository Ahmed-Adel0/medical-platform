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
        <main className='flex justify-center items-center min-h-[calc(100vh-64.8px)] px-6 sm:px-0'>
            <section className='w-full max-w-sm mx-auto flex flex-col justify-center'>
                <div className='space-y-5'>

                    <h1 className='text-center text-2xl font-semibold'>
                        {t('title')}
                    </h1>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-4'
                        >
                            {/* GRID FIELDS */}
                            <div className="grid grid-cols-2 gap-2">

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
                                className='w-full'
                                disabled={loading}
                            >
                                {loading ? t('loading') : t('submit')}
                            </Button>

                            <Or />

                            <GoogleBtn
                                disabled={loading}
                                onClick={handleGoogleRegister}
                            />

                            <p className='text-center text-sm text-gray-600'>
                                {t('haveAccount')}{' '}
                                <Link
                                    href='/login'
                                    className='text-blue-600 hover:underline'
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