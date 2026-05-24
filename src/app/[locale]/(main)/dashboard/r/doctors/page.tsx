'use client';

import { useState } from 'react';
import { DoctorCard } from './_components/DoctorCard';
import { DoctorFormModal } from './_components/DoctorFormModal';
import type { Doctor } from '@/types/dashboard';
import useDoctor from './hooks/useDoctor';
import { DoctorUser } from '@/lib/schema/users/user.schema';
import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { Plus } from 'lucide-react';

export default function DoctorsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<DoctorUser | null>(null);

  const { doctors, deleteDoctor, updateDoctor } = useDoctor();
  const lang = useLocale()

  return (
    <div className="flex flex-col space-y-3">
      <div className={`flex justify-end`}>
        <Link
          className="items-center flex gap-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          href='/dashboard/r/doctors/add'>
          إضافة
          <Plus size={17}/>
        </Link>
      </div>

      {showForm && (
        <DoctorFormModal
          doctor={editingDoctor}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editingDoctor) {
              updateDoctor({ id: editingDoctor.id, data });
            } else {
            }
            setShowForm(false);
          }}
        />
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onDelete={() => deleteDoctor(doctor.id)}
            onEdit={() => {
              setEditingDoctor(doctor);
              setShowForm(true);
            }}
          />
        ))}
      </div>

    </div>
  );
}