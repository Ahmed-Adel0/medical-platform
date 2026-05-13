'use client'
import { LoginPayload } from '@/app/[locale]/(auth)/login/schemas/login.schema';
import Section from '@/components/shared/section'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { bookingSchema, BookingType } from './booking.schema'
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

function Booking() {

    const form = useForm<BookingType>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            service: '',
            date: '',
            time: '',
            note: ''
        },
    });
    const t = useTranslations('booking')

    const onSubmit = async (data: BookingType) => {
        console.log(data);
    };

    return (
        <Section className='py-20 px-8 flex justify-center items-center'>
            <div className='max-w-5xl w-full'>
                <div className='w-full flex justify-center mb-5 text-3xl'>
                    <h1>{t('title')}</h1>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} action="" className='space-y-5'>
                        <div className='grid md:grid-cols-2 md:gap-3'>
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-600">
                                            {t('details.name')}
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder={t('placeholders.name_placeholder')}
                                                autoComplete="name"
                                                {...field}
                                            />
                                        </FormControl>
                                        {form.formState.errors.name && (
                                            <p className="text-sm text-red-500">
                                                {t(form.formState.errors.name.message as any)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-600">
                                            {t('details.email')}
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder={t('placeholders.email_placeholder')}
                                                autoComplete="email"
                                                {...field}
                                            />
                                        </FormControl>
                                        {form.formState.errors.email && (
                                            <p className="text-sm text-red-500">
                                                {t(form.formState.errors.email.message as any)}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="note"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">
                                        {t('details.note')}
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea />
                                    </FormControl>
                                    {form.formState.errors.note && (
                                        <p className="text-sm text-red-500">
                                            {t(form.formState.errors.note.message as any)}
                                        </p>
                                    )}
                                </FormItem>
                            )}
                        />

                        <Button type='submit' className='w-full py-5'>
                            {t('confirm')}
                        </Button>
                    </form>
                </Form>
            </div>
        </Section>
    )
}

export default Booking