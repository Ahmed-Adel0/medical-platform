'use client';

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { DoctorUserSchema } from '@/lib/schema/users/user.schema';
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
import { z } from 'zod';
import { supabaseBrowser } from '@/lib/api/client';
import { ImagePlus, X, Upload, FileImage } from 'lucide-react';
import useDepartment from '../../departments/hooks/useDepartment';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Role = 'DOCTOR' | 'PATIENT' | 'RECEPTIONIST' | 'ADMIN';

const ROLES: { value: Role; label: string }[] = [
  { value: 'DOCTOR', label: 'طبيب' },
  { value: 'PATIENT', label: 'مريض' },
  { value: 'RECEPTIONIST', label: 'موظف استقبال' },
  { value: 'ADMIN', label: 'مدير' },
];

const SHIFTS = ['MORNING', 'EVENING', 'NIGHT'] as const;
const SHIFT_LABELS: Record<string, string> = {
  MORNING: 'صباحي',
  EVENING: 'مسائي',
  NIGHT: 'ليلي',
};

const DoctorFormSchema = DoctorUserSchema.omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  fullName: z.string().min(3, 'الاسم الكامل مطلوب'),
});

const PatientFormSchema = z.object({
  role: z.literal('PATIENT'),
  fullName: z.string().min(3, 'الاسم الكامل مطلوب'),
  username: z.string().min(3, 'اسم المستخدم مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح'),
  patientProfile: z.object({
    phone: z.string().min(10, 'رقم الهاتف يجب ألا يقل عن 10 أرقام'),
    dateOfBirth: z.string().date().optional().or(z.literal('')),
  }),
});

const ReceptionistFormSchema = z.object({
  role: z.literal('RECEPTIONIST'),
  fullName: z.string().min(3, 'الاسم الكامل مطلوب'),
  username: z.string().min(3, 'اسم المستخدم مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح'),
  receptionistProfile: z.object({
    phone: z.string().optional(),
    shift: z.enum(SHIFTS),
  }),
});

const AdminFormSchema = z.object({
  role: z.literal('ADMIN'),
  fullName: z.string().min(3, 'الاسم الكامل مطلوب'),
  username: z.string().min(3, 'اسم المستخدم مطلوب'),
  email: z.string().email('بريد إلكتروني غير صالح'),
  adminProfile: z.object({ superAdmin: z.boolean() }),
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
    fullName: '',
    username: '',
    email: '',
    imgUrl: null,
    doctorProfile: {
      licenseNumber: '',
      specialty: '',
      experienceYears: 1,
      bio: '',
      qualifications: '',
      department_id: ''
    },
  },
  PATIENT: {
    role: 'PATIENT',
    fullName: '',
    username: '',
    email: '',
    patientProfile: { phone: '', dateOfBirth: '' },
  },
  RECEPTIONIST: {
    role: 'RECEPTIONIST', 
    fullName: '',
    username: '',
    email: '',
    receptionistProfile: { phone: '', shift: 'MORNING' },
  },
  ADMIN: {
    role: 'ADMIN',
    fullName: '',
    username: '',
    email: '',
    adminProfile: { superAdmin: false },
  },
};

async function uploadFile(file: File, path: string): Promise<string> {
  const { error } = await supabaseBrowser.storage
    .from('doctor-assets')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw new Error(error.message);

  const { data } = supabaseBrowser.storage
    .from('doctor-assets')
    .getPublicUrl(path);
  return data.publicUrl;
}

export default function AddUserPage() {
  const [activeRole, setActiveRole] = useState<Role>('DOCTOR');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [certFiles, setCertFiles] = useState<File[]>([]);
  const [certPreviews, setCertPreviews] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const avatarRef = useRef<HTMLInputElement>(null);
  const certRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const { departments } = useDepartment();

  const form = useForm<any>({
    resolver: zodResolver(schemaMap[activeRole]),
    defaultValues: defaultValuesMap[activeRole],
  });

  const handleRoleChange = (role: Role) => {
    setActiveRole(role);
    form.reset(defaultValuesMap[role]);
    setAvatarFile(null);
    setAvatarPreview(null);
    setCertFiles([]);
    setCertPreviews([]);
  };

  function pickAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  // تنظيف الـ URLs لتجنب تسريب الذاكرة (Memory Leaks)
  React.useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
      certPreviews.forEach(url => URL.revokeObjectURL(url));
    };
  }, [avatarPreview, certPreviews]);

  function pickCerts(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setCertFiles((prev) => [...prev, ...files]);
    setCertPreviews((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  }

  function removeCert(index: number) {
    URL.revokeObjectURL(certPreviews[index]); // تنظيف الـ object URL المحذوف
    setCertFiles((prev) => prev.filter((_, i) => i !== index));
    setCertPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: any) => {
      setIsUploading(true);
      try {
        let avatarUrl: string | null = null;
        if (avatarFile) {
          const ext = avatarFile.name.split('.').pop();
          avatarUrl = await uploadFile(
            avatarFile,
            `avatars/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`,
          );
        }

        const certUrls: string[] = [];
        for (const file of certFiles) {
          const ext = file.name.split('.').pop();
          const url = await uploadFile(
            file,
            `certificates/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`,
          );
          certUrls.push(url);
        }

        const payload = {
          ...data,
          imgUrl: avatarUrl ?? null,
          ...(activeRole === 'DOCTOR' && {
            doctorProfile: {
              ...data.doctorProfile,
              certificateUrls: certUrls,
            },
          }),
        };

        const result = await createUserService(payload);
        if (!result.success) throw new Error(result.error);
        return result;
      } finally {
        setIsUploading(false);
      }
    },
    onSuccess: () => {
      toast.success('تم إضافة المستخدم بنجاح!');
      form.reset(defaultValuesMap[activeRole]);
      setAvatarFile(null);
      setAvatarPreview(null);
      setCertFiles([]);
      setCertPreviews([]);
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error: Error) => {
      console.error('mutation error:', error);
      toast.error(error.message || 'حدث خطأ أثناء الإضافة');
    },
  });

  const onSubmit = (data: any) => {
    mutate(data);
  };

  const onError = (errors: any) =>
    console.error('Form validation errors:', errors);

  return (
    <main className="flex justify-center">
      <div className="w-full max-w-2xl space-y-6">
        {/* Role Tabs */}
        <div className="border-border bg-muted/30 flex gap-1 rounded-xl border p-1">
          {ROLES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => handleRoleChange(value)}
              className={[
                'flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200',
                activeRole === value
                  ? 'bg-card text-primary border-border border shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, onError)}
            className="space-y-5"
          >
            {/* Avatar — Doctor only */}
            {activeRole === 'DOCTOR' && (
              <div className="flex flex-col items-center gap-2">
                <div
                  onClick={() => avatarRef.current?.click()}
                  className="border-border bg-muted/30 hover:border-primary/40 relative h-24 w-24 cursor-pointer overflow-hidden rounded-full border-2 border-dashed transition-colors"
                >
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      className="h-full w-full object-cover"
                      alt="avatar"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                      <ImagePlus className="text-muted-foreground h-6 w-6" />
                    </div>
                  )}
                  <input
                    ref={avatarRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={pickAvatar}
                  />
                </div>
                <span className="text-muted-foreground text-xs">
                  صورة الطبيب الشخصية
                </span>
              </div>
            )}

            {/* Full Name */}
            <FormField
              name="fullName"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الاسم الكامل</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={activeRole === 'DOCTOR' ? "د. أحمد محمد" : "أحمد محمد"} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Username + Email */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                name="username"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>اسم المستخدم</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="ahmed_user" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="email"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>البريد الإلكتروني</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="example@mail.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Doctor Fields */}
            {activeRole === 'DOCTOR' && (
              <>
                {/* تم نقل التخصص إلى هنا ليكون خاصاً بالطبيب فقط منعا لتضارب الـ Validation */}
                <FormField
                  name="doctorProfile.specialty"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>التخصص</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="طب عام، جراحة، أسنان..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="doctorProfile.licenseNumber"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>رقم الترخيص الطبي</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="doctorProfile.experienceYears"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>سنوات الخبرة</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            {...field}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="doctorProfile.department_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>القسم</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(value)}
                        value={field.value || ""}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر القسم" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {departments?.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Bio */}
                <FormField
                  name="doctorProfile.bio"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>نبذة تعريفية</FormLabel>
                      <FormControl>
                        <textarea
                          {...field}
                          value={field.value ?? ''}
                          rows={3}
                          placeholder="نبذة مختصرة عن الطبيب..."
                          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full resize-none rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Qualifications */}
                <FormField
                  name="doctorProfile.qualifications"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>المؤهلات الأكاديمية</FormLabel>
                      <FormControl>
                        <textarea
                          {...field}
                          value={field.value ?? ''}
                          rows={3}
                          placeholder="بكالوريوس طب - جامعة القاهرة، ماجستير تخصص..."
                          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full resize-none rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Certificates */}
                <div className="space-y-3">
                  <label className="text-foreground text-sm font-medium">
                    صور الشهادات
                  </label>
                  <div
                    onClick={() => certRef.current?.click()}
                    className="border-border bg-muted/20 hover:border-primary/40 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 transition-colors"
                  >
                    <Upload className="text-muted-foreground h-6 w-6" />
                    <span className="text-muted-foreground text-sm">
                      اضغط لرفع صور الشهادات
                    </span>
                    <span className="text-muted-foreground/60 text-xs">
                      يمكن رفع أكثر من صورة
                    </span>
                    <input
                      ref={certRef}
                      type="file"
                      accept="image/*,application/pdf"
                      multiple
                      className="hidden"
                      onChange={pickCerts}
                    />
                  </div>
                  {certPreviews.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {certPreviews.map((preview, i) => (
                        <div
                          key={i}
                          className="group border-border bg-muted relative aspect-square overflow-hidden rounded-xl border"
                        >
                          {certFiles[i]?.type === 'application/pdf' ? (
                            <div className="flex h-full flex-col items-center justify-center gap-1">
                              <FileImage className="text-muted-foreground h-6 w-6" />
                              <span className="text-muted-foreground line-clamp-2 px-1 text-center text-[10px]">
                                {certFiles[i].name}
                              </span>
                            </div>
                          ) : (
                            <img
                              src={preview}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => removeCert(i)}
                            className="absolute top-1 right-1 rounded-full bg-black/50 p-0.5 opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <X className="h-3 w-3 text-white" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Patient Fields */}
            {activeRole === 'PATIENT' && (
              <>
                <FormField
                  name="patientProfile.phone"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>رقم الهاتف</FormLabel>
                      <FormControl>
                        <Input {...field} type="tel" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="patientProfile.dateOfBirth"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>تاريخ الميلاد</FormLabel>
                      <FormControl>
                        <Input {...field} type="date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Receptionist Fields */}
            {activeRole === 'RECEPTIONIST' && (
              <>
                <FormField
                  name="receptionistProfile.phone"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>رقم الهاتف</FormLabel>
                      <FormControl>
                        <Input {...field} type="tel" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="receptionistProfile.shift"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الوردية</FormLabel>
                      <div className="flex gap-3">
                        {SHIFTS.map((shift) => (
                          <button
                            key={shift}
                            type="button"
                            onClick={() => field.onChange(shift)}
                            className={[
                              'flex-1 rounded-lg border py-2 text-sm font-medium transition-all',
                              field.value === shift
                                ? 'border-primary bg-primary/5 text-primary ring-primary ring-1'
                                : 'border-border text-muted-foreground hover:bg-muted',
                            ].join(' ')}
                          >
                            {SHIFT_LABELS[shift]}
                          </button>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Admin Fields */}
            {activeRole === 'ADMIN' && (
              <FormField
                name="adminProfile.superAdmin"
                control={form.control}
                render={({ field }) => (
                  <FormItem className="border-border flex items-center justify-between rounded-lg border p-4">
                    <div>
                      <FormLabel className="text-base">
                        صلاحية المدير الأعلى
                      </FormLabel>
                      <p className="text-muted-foreground text-sm">
                        يمنح وصولاً كاملاً لجميع الإعدادات
                      </p>
                    </div>
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className="accent-primary h-4 w-4"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            )}

            <SubmitButton
              isSubmitting={form.formState.isSubmitting || isUploading}
              isValid={form.formState.isValid}
              text="dashboard.doctors.submit"
              error={null}
              isPending={isPending || isUploading}
              loading="dashboard.doctors.loading"
            />
          </form>
        </Form>
      </div>
    </main>
  );
}