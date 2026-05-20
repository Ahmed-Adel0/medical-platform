'use client';

import { useState } from 'react';
import { mockServices, mockClinics } from '@/lib/mock/dashboard.mock';
import type { Service } from '@/types/dashboard';
import { Plus, Pencil, Trash2, Clock, DollarSign, Heart, Sparkles, Activity, Zap } from 'lucide-react';
import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import { cn } from '@/lib/utils';
import { useTranslations, useLocale } from 'next-intl';

const iconMap: Record<string, React.ReactNode> = {
  heart: <Heart className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  activity: <Heart className="w-5 h-5" />, // Replaced with existing icons
  zap: <Zap className="w-5 h-5" />,
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const t = useTranslations('dashboard.services');
  const tClinics = useTranslations('dashboard.data.clinics');
  const tServicesData = useTranslations('dashboard.data.services');
  const locale = useLocale();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item? / هل أنت متأكد من الحذف؟')) {
      setServices((prev) => prev.filter((s) => s.id !== id));
    }
  };
  const toggleActive = (id: string) =>
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {t('count', { count: services.length })}
        </p>
        <button
          onClick={() => { setEditingService(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {t('addService')}
        </button>
      </div>

      {showForm && (
        <ServiceFormModal
          service={editingService}
          onClose={() => setShowForm(false)}
          onSave={(data) => {
            if (editingService) {
              setServices((prev) => prev.map((s) => (s.id === editingService.id ? { ...s, ...data } : s)));
            } else {
              const clinic = mockClinics.find((c) => c.id === data.clinicId);
              setServices((prev) => [...prev, { ...data as Service, id: `s${Date.now()}`, clinicName: clinic?.name ?? '', isActive: true, createdAt: new Date().toISOString().split('T')[0] }]);
            }
            setShowForm(false);
          }}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => {

          const name = tServicesData.has(`${service.id}.name`) ? tServicesData(`${service.id}.name`) : service.name;
          const description = tServicesData.has(`${service.id}.description`) ? tServicesData(`${service.id}.description`) : service.description;
          const clinicName = tClinics.has(`${service.clinicId}.name`) ? tClinics(`${service.clinicId}.name`) : service.clinicName;

          return (
            <div key={service.id} className="rounded-xl bg-card border border-border p-5 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  {iconMap[service.icon] ?? <Sparkles className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{clinicName}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <StatusBadgeWidget status={service.isActive ? 'active' : 'inactive'} />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{description}</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span className="font-semibold text-foreground">
                        {locale === 'ar' ? `${service.price} ج.م` : `EGP ${service.price}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {locale === 'ar' ? `${service.duration} دقيقة` : `${service.duration} min`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 ml-auto mr-auto sm:ml-auto sm:mr-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => toggleActive(service.id)}
                        className={cn('text-xs px-2 py-1 rounded-md font-medium transition-colors', service.isActive ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/30' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30')}
                      >
                        {service.isActive ? t('deactivate') : t('activate')}
                      </button>
                      <button onClick={() => { setEditingService(service); setShowForm(true); }} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDelete(service.id)} className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 text-muted-foreground hover:text-rose-600 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {services.length === 0 && (
          <div className="col-span-full text-center py-16 text-muted-foreground">
            {t('empty')}
          </div>
        )}
      </div>
    </div>
  );
}

function ServiceFormModal({ service, onClose, onSave }: { service: Service | null; onClose: () => void; onSave: (data: Partial<Service>) => void }) {
  const [name, setName] = useState(service?.name ?? '');
  const [description, setDescription] = useState(service?.description ?? '');
  const [price, setPrice] = useState(String(service?.price ?? ''));
  const [duration, setDuration] = useState(String(service?.duration ?? ''));
  const [clinicId, setClinicId] = useState(service?.clinicId ?? '');
  const [icon, setIcon] = useState(service?.icon ?? 'sparkles');

  const t = useTranslations('dashboard.services');
  const tDoctors = useTranslations('dashboard.doctors');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-foreground mb-5">
          {service ? t('editService') : t('addNewService')}
        </h2>
        <div className="space-y-4">
          <Field label={t('serviceName')} value={name} onChange={setName} placeholder="e.g. Cardiac Consultation" />
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">{t('description')}</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t('price')} value={price} onChange={setPrice} placeholder="350" />
            <Field label={t('duration')} value={duration} onChange={setDuration} placeholder="45" />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">{tDoctors('clinic')}</label>
            <select value={clinicId} onChange={(e) => setClinicId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all">
              <option value="">{tDoctors('selectClinic')}</option>
              {mockClinics.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-accent transition-colors">
            {t('cancel')}
          </button>
          <button onClick={() => onSave({ name, description, price: Number(price), duration: Number(duration), clinicId, icon })} className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
            {service ? t('saveChanges') : t('addService')}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
    </div>
  );
}
