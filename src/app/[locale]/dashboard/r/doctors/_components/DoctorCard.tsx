'use client';

import { Building2, Calendar, Pencil, Trash2 } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import type { DoctorUser } from '@/lib/schema/users/user.schema';
import useDepartment from '../../departments/hooks/useDepartment';

interface Props {
    doctor: DoctorUser;
    onEdit: () => void;
    onDelete: () => void;
}

export function DoctorCard({ doctor, onEdit, onDelete }: Props) {
    // 1. نقوم بجلب دالة البحث فقط من الـ Hook
    const { getDepartmentById } = useDepartment();

    const locale = useLocale();
    const tNames = useTranslations('dashboard.data.names');

    const profile = doctor.doctorProfile;
    const specialtiesArray = profile?.specialties || [];
    const specialtyId = specialtiesArray[0];

    // 2. البحث عن القسم مباشرة في المصفوفة الموجودة في الذاكرة
    // هذا لا يحتاج useEffect ولا يسبب طلبات API متكررة
    const department = specialtyId ? getDepartmentById(specialtyId) : null;

    const name = tNames.has(doctor.username) ? tNames(doctor.username) : doctor.username;
    const openDays = (doctor as any).schedule?.filter((d: any) => d.isOpen).length || 0;
    const experienceYears = profile?.experienceYears ?? 0;
    const licenseNumber = profile?.licenseNumber ?? 'N/A';

    return (
        <div className="bg-card border-border group rounded-xl border p-5 transition-all duration-200 hover:shadow-md">
            <div className="mb-4 flex items-start gap-4">
                <div className="from-primary/20 to-primary/5 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br">
                    {doctor.imgUrl ? (
                        <img src={doctor.imgUrl} alt={doctor.username} className="h-full w-full object-cover" />
                    ) : (
                        <div className="text-primary text-lg font-bold">
                            {doctor.username?.charAt(0) || 'Dr.'}
                        </div>
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-foreground text-sm leading-tight font-semibold">{name}</h3>
                            {/* عرض الاسم مباشرة من المتغير الذي قمنا بتعريفه أعلاه */}
                            <p className="text-primary mt-0.5 text-xs font-medium">
                                {department?.name || 'غير محدد'}
                            </p>
                        </div>

                        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                            <button onClick={onEdit} className="hover:bg-accent text-muted-foreground rounded-lg p-1.5 transition-colors">
                                <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={onDelete} className="text-muted-foreground rounded-lg p-1.5 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30">
                                <Trash2 className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <p className="text-muted-foreground mb-4 text-xs">
                {experienceYears} سنوات من الخبرة المهنية
            </p>

            <div className="text-muted-foreground border-border flex items-center gap-3 border-t pt-3 text-xs">
                <div className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    <span className="truncate">ترخيص: {licenseNumber}</span>
                </div>
                <div className="mr-auto flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{locale === 'ar' ? `${openDays} أيام/أسبوع` : `${openDays}d/wk`}</span>
                </div>
            </div>
        </div>
    );
}