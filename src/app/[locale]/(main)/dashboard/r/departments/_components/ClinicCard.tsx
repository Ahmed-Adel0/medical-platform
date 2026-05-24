'use client'
import { Department } from "@/lib/schema/departments/departments.schema";
import { Building2, Pencil, Trash2, UserCheck, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import useDoctor from "../../doctors/hooks/useDoctor";
import { useMemo } from "react";

export default function ClinicCard({ clinic, onEdit, onDelete }: { clinic: Department; onEdit: () => void; onDelete: () => void }) {
    const { doctors } = useDoctor();
    const t = useTranslations('dashboard.departments');
    const tData = useTranslations('dashboard.data.clinics');
    const tNames = useTranslations('dashboard.data.names');
    const name = tData.has(`${clinic.id}.name`) ? tData(`${clinic.id}.name`) : clinic.name;
    const address = tData.has(`${clinic.id}.address`) ? tData(`${clinic.id}.address`) : clinic.address;
    const managerName = clinic.manager_name && tNames.has(clinic.manager_name) ? tNames(clinic.manager_name) : clinic.manager_name;

    const doctorCount = useMemo(() => {
        if (!clinic.id) return 0;
        return doctors.filter(d =>
            Array.isArray(d.doctorProfile?.specialties) &&
            d.doctorProfile!.specialties.includes(clinic.id!)
        ).length;
    }, [doctors, clinic.id]);

    return (
        <div className="rounded-xl bg-card border border-border p-5 hover:shadow-md transition-all duration-200 group">
            <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={onEdit}
                        className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Pencil className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 text-muted-foreground hover:text-rose-600 transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <h3 className="font-semibold text-foreground text-base mb-1">{name}</h3>
            <p className="text-xs text-muted-foreground mb-3">{address}</p>

            <div className="flex items-center gap-4 pt-3 border-t border-border text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>{t('doctorsCount', { count: doctorCount })}</span>
                </div>
                {managerName && (
                    <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span className="truncate">{managerName}</span>
                    </div>
                )}
            </div>
        </div>
    );
}