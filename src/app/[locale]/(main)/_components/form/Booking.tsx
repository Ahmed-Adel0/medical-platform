'use client'

import Section from '@/components/shared/section'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { bookingSchema, BookingType } from './booking.schema'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import useWhatsApp from './hooks/useWhatsApp'
import { Loader2 } from 'lucide-react'


function Booking() {
    const t = useTranslations('booking')

    const services = [
        {
            id: 'haircut',
            label: 'Hair Cut',
        },
        {
            id: 'beard',
            label: 'Beard Trim',
        },
        {
            id: 'skincare',
            label: 'Skin Care',
        },
        {
            id: 'massage',
            label: 'Massage',
        },
    ]

    const { sendToWhatsApp } = useWhatsApp()

    const form = useForm<BookingType>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            service: [],
            date: '',
            time: '',
            note: '',
        },
    })

    const onSubmit = async (data: BookingType) => {
        console.log(data)
        sendToWhatsApp(data)
    }

    return (
        <Section id='booking' className="py-20 px-8 flex justify-center items-center bg-muted-foreground/5">
            <div className="max-w-5xl w-full">
                <div className="w-full flex justify-center mb-5 text-3xl">
                    <h1>{t('title')}</h1>
                </div>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Name */}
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
                                                placeholder={t(
                                                    'placeholders.name_placeholder'
                                                )}
                                                autoComplete="name"
                                                {...field}
                                            />
                                        </FormControl>

                                        {form.formState.errors.name && (
                                            <p className="text-sm text-red-500">
                                                {t(
                                                    form.formState.errors.name.message as any
                                                )}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            {/* Email */}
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
                                                placeholder={t(
                                                    'placeholders.email_placeholder'
                                                )}
                                                autoComplete="email"
                                                {...field}
                                            />
                                        </FormControl>

                                        {form.formState.errors.email && (
                                            <p className="text-sm text-red-500">
                                                {t(
                                                    form.formState.errors.email.message as any
                                                )}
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
                                        <FormLabel className="text-gray-600">
                                            {t('details.phone')}
                                        </FormLabel>

                                        <FormControl>
                                            <Input
                                                placeholder="+20 100 000 0000"
                                                autoComplete="tel"
                                                {...field}
                                            />
                                        </FormControl>

                                        {form.formState.errors.phone && (
                                            <p className="text-sm text-red-500">
                                                {t(
                                                    form.formState.errors.phone.message as any
                                                )}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            {/* Date */}
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-600">
                                            {t('details.date')}
                                        </FormLabel>

                                        <FormControl>
                                            <Input type="date" {...field} />
                                        </FormControl>

                                        {form.formState.errors.date && (
                                            <p className="text-sm text-red-500">
                                                {t(
                                                    form.formState.errors.date.message as any
                                                )}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />

                            {/* Time */}
                            <FormField
                                control={form.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-600">
                                            {t('details.Time')}
                                        </FormLabel>

                                        <FormControl>
                                            <Input type="time" {...field} />
                                        </FormControl>

                                        {form.formState.errors.time && (
                                            <p className="text-sm text-red-500">
                                                {t(
                                                    form.formState.errors.time.message as any
                                                )}
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Services */}
                        <FormField
                            control={form.control}
                            name="service"
                            render={() => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">
                                        {t('details.service')}
                                    </FormLabel>

                                    <div className="grid md:grid-cols-2 gap-3 mt-3">
                                        {services.map((service) => (
                                            <FormField
                                                key={service.id}
                                                control={form.control}
                                                name="service"
                                                render={({ field }) => {
                                                    return (
                                                        <FormItem className="flex items-center gap-3 border rounded-xl p-4 leading-none cursor-pointer">
                                                            <FormControl className="flex items-center justify-center">
                                                                <Checkbox
                                                                    checked={field.value?.includes(service.id)}
                                                                    onCheckedChange={(checked) => {
                                                                        return checked
                                                                            ? field.onChange([...field.value, service.id])
                                                                            : field.onChange(
                                                                                field.value?.filter((value) => value !== service.id)
                                                                            )
                                                                    }}
                                                                />
                                                            </FormControl>

                                                            <FormLabel className="font-normal cursor-pointer leading-none">
                                                                {service.label}
                                                            </FormLabel>
                                                        </FormItem>
                                                    )
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {form.formState.errors.service && (
                                        <p className="text-sm text-red-500">
                                            {t(
                                                form.formState.errors.service.message as any
                                            )}
                                        </p>
                                    )}
                                </FormItem>
                            )}
                        />

                        {/* Notes */}
                        <FormField
                            control={form.control}
                            name="note"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-600">
                                        {t('details.note')}
                                    </FormLabel>

                                    <FormControl>
                                        <Textarea
                                            placeholder={t('details.note')}
                                            className="min-h-[120px]"
                                            {...field}
                                        />
                                    </FormControl>

                                    {form.formState.errors.note && (
                                        <p className="text-sm text-red-500">
                                            {t(
                                                form.formState.errors.note.message as any
                                            )}
                                        </p>
                                    )}
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={form.formState.isSubmitting}
                            className="w-full py-6"
                        >
                            {form.formState.isSubmitting ? (
                                <>
                                    {t('loading')}
                                    < Loader2 className="animate-spin" />
                                </>
                            ) : (
                                t('confirm')
                            )}
                        </Button>
                    </form>
                </Form>
            </div >
        </Section >
    )
}

export default Booking