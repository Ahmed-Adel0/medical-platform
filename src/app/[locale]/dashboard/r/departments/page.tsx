'use client';

import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Building2,
  Users,
  UserCheck,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import useDepartment from './hooks/useDepartment';
import { ClinicFormModal } from './_components/ClinicFormModal';
import { Department } from '@/lib/schema/departments/departments.schema';
import ClinicCard from './_components/ClinicCard';

export default function ClinicsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingClinic, setEditingClinic] = useState<Department | null>(null);
  const t = useTranslations('dashboard.departments');

  const {
    departments: clinics,
    deleteDepartment,
    updateDepartment,
    createDepartment,
    isLoading,
  } = useDepartment();

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        'Are you sure you want to delete this item? / هل أنت متأكد من الحذف؟',
      )
    ) {
      deleteDepartment(id);
    }
  };

  const handleEdit = (clinic: Department) => {
    setEditingClinic(clinic);
    setShowForm(true);
  };


  const handleSave = (data: Department) => {
    const payload = {
      name: data.name,
      description: data.description,
      address: data.address,
      manager_name: data.manager_name,
      is_active: data.is_active ?? true,
    };

    if (editingClinic && editingClinic.id) {
      updateDepartment({
        ...payload,
        id: editingClinic.id,
      });
    } else {
      createDepartment(payload as Department);
    }
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {t('count', { count: clinics.length })}
        </p>
        <button
          onClick={() => {
            setEditingClinic(null);
            setShowForm(true);
          }}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t('addClinic')}
        </button>
      </div>

      {showForm && (
        <ClinicFormModal
          clinic={editingClinic}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
        />
      )}

      {isLoading ? (
        <div className="py-10 text-center">جاري تحميل البيانات...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {clinics.map((clinic) => (
            <ClinicCard
              key={clinic.id}
              clinic={clinic}
              onEdit={() => handleEdit(clinic)}
              onDelete={() => handleDelete(clinic.id!)}
            />
          ))}

          {clinics.length === 0 && (
            <div className="text-muted-foreground col-span-full py-16 text-center">
              {t('empty')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
