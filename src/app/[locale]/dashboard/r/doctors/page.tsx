'use client';

import { useState } from 'react';
import { DoctorFormModal } from './_components/DoctorFormModal';
import useDoctor from './hooks/useDoctor';
import useDepartment from '../departments/hooks/useDepartment';
import { DoctorUser } from '@/lib/schema/users/user.schema';
import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import {
  Plus,
  Loader2,
  Stethoscope,
  Building2,
  Award,
  CalendarCheck,
  Trash2,
  Pencil,
  UserPlus,
} from 'lucide-react';
import { StatCardWidget } from '@/components/dashboard/widgets/StatCardWidget';
import { cn } from '@/lib/utils';

const CATEGORY_LABELS: Record<string, string> = {
  whitening: 'تبييض الأسنان',
  orthodontics: 'تقويم الأسنان',
  implants: 'زراعة الأسنان',
  cosmetic: 'تجميل الأسنان',
  gums: 'علاج اللثة',
  fillings: 'حشوات تجميلية',
};

export default function DoctorsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<DoctorUser | null>(null);

  const {
    doctors,
    deleteDoctor,
    updateDoctor,
    isLoading: isLoadingDoctors,
  } = useDoctor();
  const { departments, isLoading: isLoadingDepts } = useDepartment();

  if (isLoadingDoctors || isLoadingDepts) {
    return (
      <div className="text-muted-foreground flex h-64 items-center justify-center gap-2 text-sm">
        <Loader2 className="text-primary h-5 w-5 animate-spin" />
        جاري التحميل...
      </div>
    );
  }

  const statsCards = [
    {
      id: 'total-doctors',
      label: 'إجمالي الأطباء',
      value: doctors.length.toString(),
      change: 0,
      trend: 'neutral' as const,
      icon: 'stethoscope',
      color: 'blue' as const,
    },
    {
      id: 'total-specialties',
      label: 'التخصصات الطبية',
      value: departments.length.toString(),
      change: 0,
      trend: 'neutral' as const,
      icon: 'building',
      color: 'green' as const,
    },
    {
      id: 'active-doctors',
      label: 'أطباء نشطين',
      value: doctors
        .filter(
          (doc) =>
            Array.isArray((doc as any).schedule) &&
            (doc as any).schedule.some((s: any) => s.isOpen),
        )
        .length.toString(),
      change: 0,
      trend: 'neutral' as const,
      icon: 'calendar',
      color: 'indigo' as const,
    },
    {
      id: 'avg-experience',
      label: 'متوسط الخبرة',
      value:
        doctors.length > 0
          ? (
              doctors.reduce(
                (sum, doc) => sum + (doc.doctorProfile?.experienceYears || 0),
                0,
              ) / doctors.length
            ).toFixed(1) + ' سنة'
          : '0 سنة',
      change: 0,
      trend: 'neutral' as const,
      icon: 'award',
      color: 'amber' as const,
    },
  ];

  const icons = {
    'total-doctors': <Stethoscope size={18} />,
    'total-specialties': <Building2 size={18} />,
    'active-doctors': <CalendarCheck size={18} />,
    'avg-experience': <Award size={18} />,
  };

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statsCards.map((item) => (
          <StatCardWidget
            key={item.id}
            card={item}
            icon={icons[item.id as keyof typeof icons]}
          />
        ))}
      </div>

      {/* Table header */}
      <div className="flex items-center justify-between">
        <h2 className="text-foreground text-sm font-semibold">
          قائمة الأطباء
          <span className="text-muted-foreground mr-2 text-xs font-normal">
            ({doctors.length} طبيب)
          </span>
        </h2>
        <Link
          href="/dashboard/r/users/add"
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          <UserPlus size={15} />
          إضافة طبيب
        </Link>
      </div>

      {/* Table */}
      <div className="border-border bg-card overflow-hidden rounded-2xl border">
        {doctors.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <Stethoscope className="text-muted-foreground/30 h-8 w-8" />
            <p className="text-muted-foreground text-sm">
              لا يوجد أطباء حتى الآن
            </p>
            <Link
              href="/dashboard/r/users/add"
              className="bg-primary text-primary-foreground flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium"
            >
              <Plus size={14} />
              إضافة أول طبيب
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-border bg-muted/40 border-b">
                <tr>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    #
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    الطبيب
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    البريد الإلكتروني
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    رقم الترخيص
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    التخصصات
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    الخبرة
                  </th>
                  <th className="text-muted-foreground px-5 py-3 text-right text-xs font-semibold">
                    إجراءات
                  </th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor, idx) => (
                  <tr
                    key={doctor.id}
                    className="border-border hover:bg-muted/30 border-b transition-colors last:border-0"
                  >
                    <td className="text-muted-foreground px-5 py-3 text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {doctor.imgUrl ? (
                          <img
                            src={doctor.imgUrl}
                            alt={doctor.fullName || doctor.username}
                            className="border-border h-9 w-9 rounded-full border object-cover"
                          />
                        ) : (
                          <div className="bg-primary/10 text-primary flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold">
                            {(doctor.fullName || doctor.username)?.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <span className="text-foreground font-medium">
                          {doctor.fullName || doctor.username}
                        </span>
                      </div>
                    </td>
                    <td
                      className="text-muted-foreground px-5 py-3 text-xs"
                      dir="ltr"
                    >
                      {doctor.email}
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-xs">
                      {doctor.doctorProfile?.licenseNumber || '—'}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {(doctor.doctorProfile?.specialties || []).length >
                        0 ? (
                          (doctor.doctorProfile?.specialties || []).map(
                            (s: string) => (
                              <span
                                key={s}
                                className="border-primary/20 bg-primary/10 text-primary rounded-full border px-2 py-0.5 text-[10px] font-medium"
                              >
                                {CATEGORY_LABELS[s] || s}
                              </span>
                            ),
                          )
                        ) : (
                          <span className="text-muted-foreground text-xs">
                            —
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="text-muted-foreground px-5 py-3 text-xs">
                      {doctor.doctorProfile?.experienceYears
                        ? `${doctor.doctorProfile.experienceYears} سنة`
                        : '—'}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingDoctor(doctor);
                            setShowForm(true);
                          }}
                          className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-lg p-1.5 transition-colors"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (
                              window.confirm('هل أنت متأكد من حذف هذا الطبيب؟')
                            ) {
                              deleteDoctor(doctor.id);
                            }
                          }}
                          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg p-1.5 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showForm && (
        <DoctorFormModal
          doctor={editingDoctor}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editingDoctor) {
              updateDoctor({ id: editingDoctor.id, data });
            }
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
