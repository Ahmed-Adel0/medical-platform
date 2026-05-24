'use client'

import { UseFormReturn } from 'react-hook-form'
import { FormControl, FormField, FormItem, FormMessage, FormLabel } from '@/components/ui/form'
import { cn } from '@/lib/utils' // تأكد من وجود دالة cn لتسهيل دمج الكلاسات
import useDepartment from '../../../departments/hooks/useDepartment'

interface DepartmentsProps {
    form: UseFormReturn<any>
}

function Departments({ form }: DepartmentsProps) {
    const { departments } = useDepartment()

    return (
        <FormField
            control={form.control}
            name="doctorProfile.specialties"
            render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-base">التخصصات المتاحة</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                        {departments.map((s) => {
                            const isSelected = Array.isArray(field.value) && field.value.includes(s.id);

                            return (
                                <div
                                    key={s.id}
                                    onClick={() => {
                                        const currentValues = Array.isArray(field.value) ? field.value : [];
                                        if (isSelected) {
                                            field.onChange(currentValues.filter((v: string) => v !== s.id));
                                        } else {
                                            field.onChange([...currentValues, s.id]);
                                        }
                                    }}
                                    className={cn(
                                        "cursor-pointer rounded-md border p-4 transition-all duration-200",
                                        isSelected
                                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                                            : "border-slate-200 hover:bg-slate-50"
                                    )}
                                >
                                    <span className="text-sm font-medium">{s.name}</span>
                                </div>
                            );
                        })}
                    </div>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default Departments