'use client';

import { useState } from 'react';
import { mockClinics } from '@/lib/mock/dashboard.mock';
import type { Clinic } from '@/types/dashboard';
import { Plus, Pencil, Trash2, Building2, Users, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export default function ClinicsPage() {
  const [clinics, setClinics] = useState<Clinic[]>(mockClinics);
  const [showForm, setShowForm] = useState(false);
  const [editingClinic, setEditingClinic] = useState<Clinic | null>(null);
  const t = useTranslations('dashboard.clinics');

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item? / هل أنت متأكد من الحذف؟')) {
      setClinics((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (clinic: Clinic) => {
    setEditingClinic(clinic);
    setShowForm(true);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {t('count', { count: clinics.length })}
        </p>
        <button
          onClick={() => { setEditingClinic(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {t('addClinic')}
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <ClinicFormModal
          clinic={editingClinic}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editingClinic) {
              setClinics((prev) => prev.map((c) => (c.id === editingClinic.id ? { ...c, ...data } : c)));
            } else {
              setClinics((prev) => [...prev, { ...data, id: `c${Date.now()}`, doctorsCount: 0, createdAt: new Date().toISOString().split('T')[0] } as Clinic]);
            }
            setShowForm(false);
          }}
        />
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {clinics.map((clinic) => (
          <ClinicCard
            key={clinic.id}
            clinic={clinic}
            onEdit={() => handleEdit(clinic)}
            onDelete={() => handleDelete(clinic.id)}
          />
        ))}
        {clinics.length === 0 && (
          <div className="col-span-full text-center py-16 text-muted-foreground">
            {t('empty')}
          </div>
        )}
      </div>
    </div>
  );
}

function ClinicCard({ clinic, onEdit, onDelete }: { clinic: Clinic; onEdit: () => void; onDelete: () => void }) {
  const t = useTranslations('dashboard.clinics');
  const tData = useTranslations('dashboard.data.clinics');
  const tSpec = useTranslations('dashboard.data.specialties');
  const tNames = useTranslations('dashboard.data.names');

  const name = tData.has(`${clinic.id}.name`) ? tData(`${clinic.id}.name`) : clinic.name;
  const address = tData.has(`${clinic.id}.address`) ? tData(`${clinic.id}.address`) : clinic.address;
  const managerName = clinic.managerName && tNames.has(clinic.managerName) ? tNames(clinic.managerName) : clinic.managerName;

  return (
    <div className="rounded-xl bg-card border border-border p-5 hover:shadow-md transition-all duration-200 group">
      {/* Header */}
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

      {/* Specialties */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {clinic.specialties.map((s) => (
          <span key={s} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">
            {tSpec.has(s) ? tSpec(s) : s}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 pt-3 border-t border-border text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          <span>{t('doctorsCount', { count: clinic.doctorsCount })}</span>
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

function ClinicFormModal({
  clinic,
  onClose,
  onSave,
}: {
  clinic: Clinic | null;
  onClose: () => void;
  onSave: (data: Partial<Clinic>) => void;
}) {
  const [name, setName] = useState(clinic?.name ?? '');
  const [address, setAddress] = useState(clinic?.address ?? '');
  const [phone, setPhone] = useState(clinic?.phone ?? '');
  const [managerName, setManagerName] = useState(clinic?.managerName ?? '');
  const t = useTranslations('dashboard.clinics');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-foreground mb-5">
          {clinic ? t('editClinic') : t('addNewClinic')}
        </h2>
        <div className="space-y-4">
          <FormField label={t('clinicName')} value={name} onChange={setName} placeholder="e.g. Al-Shifa Medical Center" />
          <FormField label={t('address')} value={address} onChange={setAddress} placeholder="e.g. 12 Tahrir Square, Cairo" />
          <FormField label={t('phone')} value={phone} onChange={setPhone} placeholder="+20 11 1234 5678" />
          <FormField label={t('managerName')} value={managerName} onChange={setManagerName} placeholder="Optional" />
        </div>
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            onClick={() => onSave({ name, address, phone, managerName: managerName || null, managerId: null, image: '', specialties: [] })}
            disabled={!name.trim() || !address.trim() || !phone.trim()}
            className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {clinic ? t('saveChanges') : t('createClinic')}
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
      />
    </div>
  );
}
