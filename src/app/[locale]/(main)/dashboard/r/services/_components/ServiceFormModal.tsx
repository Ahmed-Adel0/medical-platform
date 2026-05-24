'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations, useLocale } from 'next-intl';
import { Loader2, X } from 'lucide-react';

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import useDepartment from '../../departments/hooks/useDepartment';
import { MedicalServiceRecord } from '@/lib/services/services/fetch-service.service';
import { ServiceInput } from '@/lib/services/services/create-service.service';
import { serviceSchema, ServiceFormValues } from './service.schema';

interface ServiceFormModalProps {
    /** Pass an existing service to enter edit mode, null for create mode */
    service: MedicalServiceRecord | null;
    onClose: () => void;
    onSave: (data: ServiceInput, id?: string) => void;
    isSaving: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function ServiceFormModal({
    service,
    onClose,
    onSave,
    isSaving,
}: ServiceFormModalProps) {
    const t = useTranslations('dashboard.services');
    const locale = useLocale();
    const isRTL = locale === 'ar';

    const { departments, isLoading: isLoadingDepts } = useDepartment();

    const form = useForm<ServiceFormValues>({
        resolver: zodResolver(serviceSchema) as any,
        mode: 'onBlur',
        defaultValues: {
            name: '',
            price: '' as any,
            duration_minutes: '' as any,
            departmentId: '',
        },
    });

    // Populate form when editing
    useEffect(() => {
        if (service) {
            form.reset({
                name: service.name,
                price: service.price,
                duration_minutes: service.duration_minutes,
                departmentId: service.departmentId ?? '',
            });
        } else {
            form.reset({
                name: '',
                price: undefined as unknown as number,
                duration_minutes: undefined as unknown as number,
                departmentId: '',
            });
        }
    }, [service, form]);

    const onSubmit = (values: ServiceFormValues) => {
        onSave(values, service?.id);
    };

    // Close on backdrop click
    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
        >
            <div
                dir={isRTL ? 'rtl' : 'ltr'}
                className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200"
            >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-foreground">
                        {service ? t('editService') : t('addNewService')}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        aria-label="close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                        {/* Service Name */}
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('serviceName')}</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder={t('serviceNamePlaceholder')}
                                            disabled={isSaving}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Price + Duration — two columns */}
                        <div className="grid grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('price')}</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                min={0}
                                                placeholder="0"
                                                disabled={isSaving}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="duration_minutes"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('duration')}</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                min={1}
                                                placeholder="30"
                                                disabled={isSaving}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Department Select */}
                        <FormField
                            control={form.control}
                            name="departmentId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('department')}</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        disabled={isSaving || isLoadingDepts}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue
                                                    placeholder={
                                                        isLoadingDepts
                                                            ? t('loadingDepartments')
                                                            : t('selectDepartment')
                                                    }
                                                />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {departments.map((dept) => (
                                                <SelectItem key={dept.id} value={dept.id!}>
                                                    {dept.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Actions */}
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
                            <Button
                                type="submit"
                                className="flex-1"
                                disabled={isSaving || isLoadingDepts}
                            >
                                {isSaving && (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                )}
                                {service ? t('saveChanges') : t('addService')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}