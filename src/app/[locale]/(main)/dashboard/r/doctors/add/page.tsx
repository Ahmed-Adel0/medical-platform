'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import {
    DoctorUserSchema,
    UserSchema,
} from '@/lib/schema/users/user.schema';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import SubmitButton from '@/components/shared/submit-button';
import { createUserService } from '@/lib/services/users/users/create-user.service';
import Departments from './_components/Debartments';

type Role = 'DOCTOR' | 'PATIENT' | 'RECEPTIONIST' | 'ADMIN';

const ROLES: { value: Role; label: string }[] = [
    { value: 'DOCTOR', label: 'طبيب' },
    { value: 'PATIENT', label: 'مريض' },
    { value: 'RECEPTIONIST', label: 'موظف استقبال' },
    { value: 'ADMIN', label: 'مدير' },
];

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const SHIFTS = ['MORNING', 'EVENING', 'NIGHT'] as const;
const SHIFT_LABELS: Record<string, string> = {
    MORNING: 'صباحي',
    EVENING: 'مسائي',
    NIGHT: 'ليلي',
};

const DoctorFormSchema = DoctorUserSchema.omit({ id: true, createdAt: true, status: true });

const PatientFormSchema = z.object({
    role: z.literal('PATIENT'),
    username: z.string().min(3),
    email: z.string().email(),
    imgUrl: z.string().url().nullable().optional(),
    patientProfile: z.object({
        phone: z.string().min(10),
        dateOfBirth: z.string().date().optional(),
        bloodType: z.enum(BLOOD_TYPES).optional(),
    }),
});

const ReceptionistFormSchema = z.object({
    role: z.literal('RECEPTIONIST'),
    username: z.string().min(3),
    email: z.string().email(),
    imgUrl: z.string().url().nullable().optional(),
    receptionistProfile: z.object({
        phone: z.string().optional(),
        shift: z.enum(SHIFTS),
    }),
});

const AdminFormSchema = z.object({
    role: z.literal('ADMIN'),
    username: z.string().min(3),
    email: z.string().email(),
    imgUrl: z.string().url().nullable().optional(),
    adminProfile: z.object({
        superAdmin: z.boolean(),
    }),
});

const schemaMap = {
    DOCTOR: DoctorFormSchema,
    PATIENT: PatientFormSchema,
    RECEPTIONIST: ReceptionistFormSchema,
    ADMIN: AdminFormSchema,
} as const;

const defaultValuesMap: Record<Role, object> = {
    DOCTOR: {
        role: 'DOCTOR',
        username: '',
        email: '',
        imgUrl: '',
        doctorProfile: { licenseNumber: '', specialties: [], experienceYears: 1 },
    },
    PATIENT: {
        role: 'PATIENT',
        username: '',
        email: '',
        imgUrl: '',
        patientProfile: { phone: '', dateOfBirth: '', bloodType: undefined },
    },
    RECEPTIONIST: {
        role: 'RECEPTIONIST',
        username: '',
        email: '',
        imgUrl: '',
        receptionistProfile: { phone: '', shift: 'MORNING' },
    },
    ADMIN: {
        role: 'ADMIN',
        username: '',
        email: '',
        imgUrl: '',
        adminProfile: { superAdmin: false },
    },
};

export default function AddUserPage() {
    const [activeRole, setActiveRole] = useState<Role>('DOCTOR');
    const queryClient = useQueryClient();

    const form = useForm<any>({
        resolver: zodResolver(schemaMap[activeRole]),
        defaultValues: defaultValuesMap[activeRole],
    });

    const handleRoleChange = (role: Role) => {
        setActiveRole(role);
        form.reset(defaultValuesMap[role]);
    };

    const { mutate, isPending } = useMutation({
        mutationFn: async (data: any) => {
            const result = await createUserService(data);
            if (!result.success) throw new Error(result.error);
            return result;
        },
        onSuccess: () => {
            toast.success('تم إضافة المستخدم بنجاح!');
            form.reset(defaultValuesMap[activeRole]);
            queryClient.invalidateQueries({ queryKey: ['doctors'] });
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (error: Error) => {
            toast.error(error.message || 'حدث خطأ أثناء الإضافة');
        },
    });

    const onSubmit = (data: any) => mutate(data);
    const onError = (errors: any) => console.log('Form Errors:', errors);

    return (
        <main className="flex justify-center">
            <div className="w-full space-y-6">

                <div className="flex rounded-xl border border-slate-200 p-1 gap-1 bg-slate-50">
                    {ROLES.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => handleRoleChange(value)}
                            className={[
                                'flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200',
                                activeRole === value
                                    ? 'bg-white shadow-sm text-primary border border-slate-200'
                                    : 'text-slate-500 hover:text-slate-700',
                            ].join(' ')}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit, onError)} className="space-y-6">

                        <FormField name="imgUrl" control={form.control} render={({ field }) => (
                            <FormItem>
                                <FormLabel>رابط الصورة</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="https://..." />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField name="username" control={form.control} render={({ field }) => (
                                <FormItem>
                                    <FormLabel>اسم المستخدم</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField name="email" control={form.control} render={({ field }) => (
                                <FormItem>
                                    <FormLabel>البريد الإلكتروني</FormLabel>
                                    <FormControl><Input {...field} type="email" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>

                        {activeRole === 'DOCTOR' && (
                            <>
                                <FormField name="doctorProfile.licenseNumber" control={form.control} render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>رقم الترخيص الطبي</FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField name="doctorProfile.experienceYears" control={form.control} render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>سنوات الخبرة</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={0}
                                                {...field}
                                                onChange={(e) => field.onChange(Number(e.target.value))}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <Departments form={form} />
                            </>
                        )}

                        {activeRole === 'PATIENT' && (
                            <>
                                <FormField name="patientProfile.phone" control={form.control} render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>رقم الهاتف</FormLabel>
                                        <FormControl><Input {...field} type="tel" /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField name="patientProfile.dateOfBirth" control={form.control} render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>تاريخ الميلاد</FormLabel>
                                            <FormControl><Input {...field} type="date" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField name="patientProfile.bloodType" control={form.control} render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>فصيلة الدم</FormLabel>
                                            <FormControl>
                                                <select
                                                    {...field}
                                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                                                >
                                                    <option value="">اختر فصيلة الدم</option>
                                                    {BLOOD_TYPES.map((bt) => (
                                                        <option key={bt} value={bt}>{bt}</option>
                                                    ))}
                                                </select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                            </>
                        )}

                        {activeRole === 'RECEPTIONIST' && (
                            <>
                                <FormField name="receptionistProfile.phone" control={form.control} render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>رقم الهاتف</FormLabel>
                                        <FormControl><Input {...field} type="tel" /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField name="receptionistProfile.shift" control={form.control} render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>الوردية</FormLabel>
                                        <div className="flex gap-3">
                                            {SHIFTS.map((shift) => (
                                                <button
                                                    key={shift}
                                                    type="button"
                                                    onClick={() => field.onChange(shift)}
                                                    className={[
                                                        'flex-1 rounded-lg border py-2 text-sm font-medium transition-all duration-200',
                                                        field.value === shift
                                                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                                                            : 'border-slate-200 text-slate-500 hover:bg-slate-50',
                                                    ].join(' ')}
                                                >
                                                    {SHIFT_LABELS[shift]}
                                                </button>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </>
                        )}

                        {activeRole === 'ADMIN' && (
                            <FormField name="adminProfile.superAdmin" control={form.control} render={({ field }) => (
                                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                                    <div>
                                        <FormLabel className="text-base">صلاحية المدير الأعلى</FormLabel>
                                        <p className="text-sm text-muted-foreground">
                                            يمنح وصولاً كاملاً لجميع الإعدادات
                                        </p>
                                    </div>
                                    <FormControl>
                                        <input
                                            type="checkbox"
                                            checked={field.value}
                                            onChange={(e) => field.onChange(e.target.checked)}
                                            className="h-4 w-4 accent-primary"
                                        />
                                    </FormControl>
                                </FormItem>
                            )} />
                        )}

                        <SubmitButton
                            isSubmitting={form.formState.isSubmitting}
                            isValid={form.formState.isValid}
                            text="dashboard.doctors.submit"
                            error={null}
                            isPending={isPending}
                            loading="dashboard.doctors.loading"
                        />
                    </form>
                </Form>
            </div>
        </main>
    );
}