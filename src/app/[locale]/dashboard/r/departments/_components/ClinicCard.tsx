'use client';
import { Department } from '@/lib/schema/departments/departments.schema';
import { Building2, Pencil, Trash2, UserCheck, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import useDoctor from '../../doctors/hooks/useDoctor';
import { useMemo } from 'react';

export default function ClinicCard({
  clinic,
  onEdit,
  onDelete,
}: {
  clinic: Department;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { doctors } = useDoctor();
  const t = useTranslations('dashboard.departments');

  const name = clinic.name;
  const description = clinic.description;
  const managerName = clinic.manager_name;

  const doctorCount = useMemo(() => {
    if (!clinic.id) return 0;
    return doctors.filter(
      (d) =>
        Array.isArray(d.doctorProfile?.specialties) &&
        d.doctorProfile!.specialties.includes(clinic.id!),
    ).length;
  }, [doctors, clinic.id]);

  return (
    <div className="bg-card border-border group rounded-xl border p-5 transition-all duration-200 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between">
        <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded-xl">
          <Building2 className="text-primary h-6 w-6" />
        </div>
        <div className="flex items-center gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={onEdit}
            className="hover:bg-accent text-muted-foreground hover:text-foreground rounded-lg p-1.5 transition-colors"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={onDelete}
            className="text-muted-foreground rounded-lg p-1.5 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <h3 className="text-foreground mb-1 text-base font-semibold">{name}</h3>
      <p className="text-muted-foreground mb-3 text-xs">{description}</p>

      <div className="border-border text-muted-foreground flex items-center gap-4 border-t pt-3 text-sm">
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" />
          <span>{t('doctorsCount', { count: doctorCount })}</span>
        </div>
        {managerName && (
          <div className="flex items-center gap-1.5">
            <UserCheck className="h-3.5 w-3.5" />
            <span className="truncate">{managerName}</span>
          </div>
        )}
      </div>
    </div>
  );
}
