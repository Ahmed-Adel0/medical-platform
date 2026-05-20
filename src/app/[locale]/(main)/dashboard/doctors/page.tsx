'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { mockDoctors, mockClinics } from '@/lib/mock/dashboard.mock';
import type { Doctor } from '@/types/dashboard';
import { Plus, Pencil, Trash2, Star, Building2, Calendar } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const t = useTranslations('dashboard.doctors');

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        'Are you sure you want to delete this item? / هل أنت متأكد من الحذف؟',
      )
    ) {
      setDoctors((prev) => prev.filter((d) => d.id !== id));
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {t('count', { count: doctors.length })}
        </p>
        <button
          onClick={() => {
            setEditingDoctor(null);
            setShowForm(true);
          }}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t('addDoctor')}
        </button>
      </div>

      {showForm && (
        <DoctorFormModal
          doctor={editingDoctor}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editingDoctor) {
              setDoctors((prev) =>
                prev.map((d) =>
                  d.id === editingDoctor.id ? { ...d, ...data } : d,
                ),
              );
            } else {
              const clinic = mockClinics.find((c) => c.id === data.clinicId);
              setDoctors((prev) => [
                ...prev,
                {
                  ...(data as Doctor),
                  id: `d${Date.now()}`,
                  clinicName: clinic?.name ?? '',
                  rating: 0,
                  reviewsCount: 0,
                  schedule: [],
                  createdAt: new Date().toISOString().split('T')[0],
                },
              ]);
            }
            setShowForm(false);
          }}
        />
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onEdit={() => {
              setEditingDoctor(doctor);
              setShowForm(true);
            }}
            onDelete={() => handleDelete(doctor.id)}
          />
        ))}
        {doctors.length === 0 && (
          <div className="text-muted-foreground col-span-full py-16 text-center">
            {t('empty')}
          </div>
        )}
      </div>
    </div>
  );
}

function DoctorCard({
  doctor,
  onEdit,
  onDelete,
}: {
  doctor: Doctor;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const openDays = doctor.schedule.filter((d) => d.isOpen).length;
  const locale = useLocale();
  const tNames = useTranslations('dashboard.data.names');
  const tSpec = useTranslations('dashboard.data.specialties');
  const tDocsData = useTranslations('dashboard.data.doctors');
  const tClinics = useTranslations('dashboard.data.clinics');

  const name = tNames.has(doctor.name) ? tNames(doctor.name) : doctor.name;
  const specialty = tSpec.has(doctor.specialty)
    ? tSpec(doctor.specialty)
    : doctor.specialty;
  const bio = tDocsData.has(`${doctor.id}.bio`)
    ? tDocsData(`${doctor.id}.bio`)
    : doctor.bio;
  const clinicName = tClinics.has(`${doctor.clinicId}.name`)
    ? tClinics(`${doctor.clinicId}.name`)
    : doctor.clinicName;

  return (
    <div className="bg-card border-border group rounded-xl border p-5 transition-all duration-200 hover:shadow-md">
      <div className="mb-4 flex items-start gap-4">
        {/* Avatar */}
        <div className="from-primary/20 to-primary/5 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br">
          {doctor.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="text-primary text-lg font-bold">
              {doctor.name
                .split(' ')
                .map((n) => n[0])
                .slice(1, 3)
                .join('')}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-foreground text-sm leading-tight font-semibold">
                {name}
              </h3>
              <p className="text-primary mt-0.5 text-xs font-medium">
                {specialty}
              </p>
            </div>
            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={onEdit}
                className="hover:bg-accent text-muted-foreground rounded-lg p-1.5 transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={onDelete}
                className="text-muted-foreground rounded-lg p-1.5 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="text-muted-foreground mb-4 line-clamp-2 text-xs">{bio}</p>

      <div className="text-muted-foreground border-border flex items-center gap-3 border-t pt-3 text-xs">
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="text-foreground font-medium">{doctor.rating}</span>
          <span>({doctor.reviewsCount})</span>
        </div>
        <div className="flex items-center gap-1">
          <Building2 className="h-3.5 w-3.5" />
          <span className="truncate">{clinicName}</span>
        </div>
        <div className="mr-auto ml-auto flex items-center gap-1 sm:mr-0 sm:ml-auto">
          <Calendar className="h-3.5 w-3.5" />
          <span>
            {locale === 'ar' ? `${openDays} أيام/أسبوع` : `${openDays}d/wk`}
          </span>
        </div>
      </div>
    </div>
  );
}

function DoctorFormModal({
  doctor,
  onClose,
  onSave,
}: {
  doctor: Doctor | null;
  onClose: () => void;
  onSave: (data: Partial<Doctor>) => void;
}) {
  const [name, setName] = useState(doctor?.name ?? '');
  const [specialty, setSpecialty] = useState(doctor?.specialty ?? '');
  const [bio, setBio] = useState(doctor?.bio ?? '');
  const [clinicId, setClinicId] = useState(doctor?.clinicId ?? '');
  const [avatarUrl, setAvatarUrl] = useState<string>(doctor?.avatar ?? '');
  const t = useTranslations('dashboard.doctors');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-card border-border w-full max-w-md rounded-xl border p-6 shadow-xl">
        <h2 className="text-foreground mb-5 text-lg font-semibold">
          {doctor ? t('editDoctor') : t('addNewDoctor')}
        </h2>
        <div className="space-y-4">
          <div>
            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">
              {t('fullName')}
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Name"
            />
          </div>
          <div>
            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">
              {t('specialty')}
            </label>
            <Input
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="e.g. Cardiology"
            />
          </div>
          <div>
            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">
              {t('clinic')}
            </label>
            <select
              value={clinicId}
              onChange={(e) => setClinicId(e.target.value)}
              className="border-border bg-background text-foreground focus:ring-primary/30 focus:border-primary w-full rounded-lg border px-3 py-2 text-sm transition-all outline-none focus:ring-2"
            >
              <option value="">{t('selectClinic')}</option>
              {mockClinics.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">
              {t('bio')}
            </label>
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder="Short bio..."
            />
          </div>
          <div>
            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">
              {t('photo')}
            </label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  setAvatarUrl(String(reader.result ?? ''));
                };
                reader.readAsDataURL(file);
              }}
            />
            {avatarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt="avatar preview"
                className="mt-2 h-20 w-20 rounded-md object-cover"
              />
            )}
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={onClose}
            className="border-border text-muted-foreground hover:bg-accent flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            onClick={() =>
              onSave({ name, specialty, bio, clinicId, avatar: avatarUrl })
            }
            disabled={!name.trim() || !specialty.trim() || !clinicId}
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            {doctor ? t('saveChanges') : t('addDoctor')}
          </button>
        </div>
      </div>
    </div>
  );
}
