'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
  Department,
  departmentSchema,
} from '@/lib/schema/departments/departments.schema';

interface Props {
  clinic: Department | null;
  onClose: () => void;
  onSave: (data: Department) => void;
}

export function ClinicFormModal({ clinic, onClose, onSave }: Props) {
  const form = useForm<Department>({
    resolver: zodResolver(departmentSchema),
    defaultValues: clinic || {
      name: '',
      description: '',
      address: '',
      manager_name: '',
      is_active: true,
    },
  });

  const onSubmit = (data: Department) => {
    const payload = {
      name: data.name,
      description: data.description || null,
      address: data.address || null,
      manager_name: data.manager_name || null,
      is_active: data.is_active ?? true,
    };

    onSave(payload as Department);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-card border-border w-full max-w-md rounded-xl border p-6 shadow-xl">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, (errors) =>
              console.log('أخطاء التحقق:', errors),
            )}
            className="space-y-4"
          >
            {/* title */}
            <h2 className="text-foreground mb-5 text-lg font-semibold">
              {clinic ? 'تعديل العيادة' : 'إضافة عيادة جديدة'}
            </h2>

            {/* name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الاسم</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الوصف</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>العنوان</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* manager name */}
            <FormField
              control={form.control}
              name="manager_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المدير</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* confirm & cancel btns */}
            <div className="mt-6 flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
              >
                إلغاء
              </Button>
              <Button type="submit" className="flex-1">
                حفظ
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
