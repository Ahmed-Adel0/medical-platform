'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations, useLocale } from 'next-intl';
import { Loader2 } from 'lucide-react';

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const reviewSchema = z.object({
    rating: z.coerce.number().min(1, { message: 'required' }).max(5),
    description: z.string().optional(),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;

interface CreateReviewModalProps {
    onClose: () => void;
    onSave: (data: ReviewFormValues) => void;
    isSaving: boolean;
}

export function CreateReviewModal({
    onClose,
    onSave,
    isSaving,
}: CreateReviewModalProps) {
    const t = useTranslations('dashboard.reviews');
    const locale = useLocale();

    const form = useForm<ReviewFormValues>({
        resolver: zodResolver(reviewSchema) as any,
        defaultValues: { rating: '' as any, description: '' },
    });

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                dir={locale === 'ar' ? 'rtl' : 'ltr'}
                className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200"
            >
                <h2 className="mb-5 text-lg font-semibold text-foreground">
                    {t('addNewReview')}
                </h2>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="rating"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('rating')}</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="number"
                                            min={1}
                                            max={5}
                                            disabled={isSaving}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('description')}</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            rows={3}
                                            disabled={isSaving}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-3 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1"
                                onClick={onClose}
                                disabled={isSaving}
                            >
                                {t('cancel')}
                            </Button>
                            <Button type="submit" className="flex-1" disabled={isSaving}>
                                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {t('addReview')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}