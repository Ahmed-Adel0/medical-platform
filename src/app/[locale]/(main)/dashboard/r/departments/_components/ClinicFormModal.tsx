'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Department, departmentSchema } from '@/lib/schema/departments/departments.schema';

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
            address: '',
            manager_name: '',
            is_active: true,
        },
    });

    const onSubmit = (data: Department) => {
        const payload = {
            name: data.name,
            address: data.address || null,
            manager_name: data.manager_name || null,
            is_active: data.is_active ?? true,
        };

        onSave(payload as Department);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-xl w-full max-w-md p-6 shadow-xl">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(
                        onSubmit,
                        (errors) => console.log("أخطاء التحقق:", errors)
                    )} className="space-y-4">

                        {/* title */}
                        <h2 className="text-lg font-semibold text-foreground mb-5">
                            {clinic ? 'تعديل العيادة' : 'إضافة عيادة جديدة'}
                        </h2>

                        {/* name */}
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>اسم العيادة</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />

                        {/* address */}
                        <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem>
                                <FormLabel>العنوان</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        value={field.value ?? ""}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />

                        {/* manager name */}
                        <FormField control={form.control} name="manager_name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>اسم المدير</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        value={field.value ?? ""}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        {/* confirm & cancel btns */}
                        <div className="flex items-center gap-3 mt-6">
                            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>إلغاء</Button>
                            <Button type="submit" className="flex-1">حفظ</Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}