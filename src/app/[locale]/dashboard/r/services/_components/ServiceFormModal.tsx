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

// Lucide icon options for services
const ICON_OPTIONS = [
  { value: 'Stethoscope', label: 'سماعة طبية' },
  { value: 'Smile', label: 'ابتسامة' },
  { value: 'Sparkles', label: 'بريق' },
  { value: 'Heart', label: 'قلب' },
  { value: 'ShieldCheck', label: 'حماية' },
  { value: 'Syringe', label: 'حقنة' },
  { value: 'Microscope', label: 'مجهر' },
  { value: 'Activity', label: 'نشاط' },
];

interface ServiceFormModalProps {
  service: MedicalServiceRecord | null;
  onClose: () => void;
  onSave: (data: ServiceInput, id?: string) => void;
  isSaving: boolean;
}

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
      description: '',
      icon: 'Stethoscope',
      price: undefined,
      duration_minutes: undefined,
      departmentId: '',
    },
  });

  useEffect(() => {
    if (service) {
      form.reset({
        name: service.name,
        description: service.description ?? '',
        icon: service.icon ?? 'Stethoscope',
        price: service.price ?? undefined,
        duration_minutes: service.duration_minutes ?? undefined,
        departmentId: service.departmentId ?? '',
      });
    } else {
      form.reset({
        name: '',
        description: '',
        icon: 'Stethoscope',
        price: undefined,
        duration_minutes: undefined,
        departmentId: '',
      });
    }
  }, [service, form]);

  const onSubmit = (values: ServiceFormValues) => {
    onSave(values, service?.id);
  };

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
        className="border-border bg-card animate-in fade-in-0 zoom-in-95 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border p-6 shadow-2xl duration-200"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-foreground text-lg font-semibold">
            {service ? t('editService') : t('addNewService')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-lg p-1.5 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Name */}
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

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الوصف</FormLabel>
                  <FormControl>
                    <textarea
                      {...field}
                      value={field.value ?? ''}
                      placeholder="وصف مختصر للخدمة..."
                      rows={3}
                      disabled={isSaving}
                      className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full resize-none rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Icon */}
            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الأيقونة</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value ?? 'Stethoscope'}
                    disabled={isSaving}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر أيقونة" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ICON_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Price + Duration */}
            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('price')}{' '}
                      <span className="text-muted-foreground text-xs">
                        (اختياري)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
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
                    <FormLabel>
                      {t('duration')}{' '}
                      <span className="text-muted-foreground text-xs">
                        (اختياري)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        value={field.value ?? ''}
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

            {/* Department */}
            <FormField
              control={form.control}
              name="departmentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t('department')}{' '}
                    <span className="text-muted-foreground text-xs">
                      (اختياري)
                    </span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value ?? ''}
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
              <Button type="submit" className="flex-1" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {service ? t('saveChanges') : t('addService')}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
