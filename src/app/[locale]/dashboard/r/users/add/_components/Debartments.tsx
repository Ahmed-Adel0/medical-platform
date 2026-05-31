'use client';

import { UseFormReturn } from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';
import useDepartment from '../../../departments/hooks/useDepartment';

interface DepartmentsProps {
  form: UseFormReturn<any>;
}

function Departments({ form }: DepartmentsProps) {
  const { departments } = useDepartment();

  return (
    <FormField
      control={form.control}
      name="doctorProfile.specialty"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base font-semibold">
            القسم الطبي
            <span className="text-muted-foreground mr-1 text-xs font-normal">
              (اختر قسماً واحداً)
            </span>
          </FormLabel>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {departments.map((dept) => {
              const isSelected = field.value === dept.id;
              return (
                <div
                  key={dept.id}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      field.onChange(dept.id);
                    }
                  }}
                  onClick={() => field.onChange(dept.id)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-4 transition-all duration-200 select-none',
                    isSelected
                      ? 'border-primary bg-primary/5 ring-primary/50 shadow-sm ring-2'
                      : 'border-border hover:border-primary/40 hover:bg-muted/40',
                  )}
                >
                  <span className="text-sm leading-tight font-medium">
                    {dept.name}
                  </span>
                  {isSelected && (
                    <CheckCircle2 size={16} className="text-primary shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default Departments;
