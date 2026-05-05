import { useTranslations } from 'next-intl'
import React from 'react'
import { useForm } from 'react-hook-form'
import { registerDefaultValues, registerPayload, registerSchema } from './schema/register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

function page() {
    const t = useTranslations('auth.register')

    const form = useForm<registerPayload>({
        resolver: zodResolver(registerSchema),
        defaultValues: registerDefaultValues,
    })

    const onSubmit = async (data: registerPayload) => {
        console.log(data)
    }

    return (
        <main className='flex justify-center items-center min-h-screen sm:px-0 px-6'>
            <section className="w-full max-w-sm mx-auto flex flex-col justify-center">
                <div className="space-y-5">
                    <h1 className="text-center text-2xl font-semibold">{t('title')}</h1>

                    {/* body of form */}
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                            {/* FullName */}
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('username')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder={t('username')} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Email */}
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('email')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder={t('email')} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Password */}
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('password')}</FormLabel>
                                        <FormControl>
                                            <Input type="password" {...field} placeholder={t('password')} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full">
                                {t('submit')}
                            </Button>
                        </form>
                    </Form>
                </div>
            </section>
        </main>
    )
}

export default page
