'use client'

import { FormField, FormItem, FormControl } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { UseFormReturn } from 'react-hook-form'
import { BookingType } from '../schemas/booking.inputs.schema'
import { useTranslations } from 'next-intl'
import { StickyNote, Loader2 } from 'lucide-react'
import H3 from './H3'
import { Textarea } from '@/components/ui/textarea'

interface Props {
    form: UseFormReturn<BookingType>
    isLoading: boolean
}

export function BookingNoteField({ form, isLoading }: Props) {
    const t = useTranslations('booking')

    return (
        <div className="space-y-8">

            <div>
                <H3>
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground">
                        <StickyNote size={15} />
                    </span>
                    {t('details.note')}
                </H3>

                <FormField
                    control={form.control}
                    name="note"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Textarea
                                    placeholder={t('details.note')}
                                    className="min-h-[130px] bg-background border-border/70 focus-visible:ring-accent/30 focus-visible:border-accent transition-all resize-none"
                                    {...field}
                                    value={field.value ?? ''}
                                />
                            </FormControl>
                            {form.formState.errors.note && (
                                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                                    <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                                    {t(form.formState.errors.note.message as any)}
                                </p>
                            )}
                        </FormItem>
                    )}
                />
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-13 text-base font-bold rounded-2xl bg-gradient-to-r from-accent to-secondary text-accent-foreground hover:opacity-90 shadow-lg shadow-accent/25 transition-all duration-300 hover:scale-[1.01]"
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                        {t('loading')}
                        <Loader2 size={18} className="animate-spin" />
                    </span>
                ) : (
                    t('confirm')
                )}
            </Button>
        </div>
    )
}