'use client'

import { FormField, FormItem, FormLabel, FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { UseFormReturn } from 'react-hook-form'
import { BookingType } from '../schemas/booking.inputs.schema'
import { useTranslations } from 'next-intl'
import { User, Phone, CalendarDays, Clock } from 'lucide-react'
import H3 from './H3'

interface Props {
    form: UseFormReturn<BookingType>
}

export function BookingPersonalFields({ form }: Props) {
    const t = useTranslations('booking')

    return (
        <div>
            <H3>
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground">
                    <User size={15} />
                </span>
                {t('details.name')}
            </H3>

            <div className="grid md:grid-cols-2 gap-5 w-full h-full">
                {/* Name Input */}
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                <User size={13} className="text-foreground" />
                                {t('details.name')}
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder={t('placeholders.name_placeholder')}
                                    autoComplete="name"
                                    className="h-11 bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all"
                                    {...field}
                                />
                            </FormControl>
                            {form.formState.errors.name && (
                                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                    {t(form.formState.errors.name.message as any)}
                                </p>
                            )}
                        </FormItem>
                    )}
                />

                {/* Phone Input */}
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-muted-foreground font-medium flex items-center gap-1.5">
                                <Phone size={13} className="text-foreground" />
                                {t('details.phone')}
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="+20 100 000 0000"
                                    autoComplete="tel"
                                    className="h-11 bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all"
                                    {...field}
                                />
                            </FormControl>
                            {form.formState.errors.phone && (
                                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                    {t(form.formState.errors.phone.message as any)}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
            </div>
        </div>
    )
}