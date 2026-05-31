'use client';

import { useState } from 'react';
import {
  Plus,
  Trash2,
  Clock,
  DollarSign,
  Sparkles,
  Zap,
  Heart,
  Pencil,
  Building2,
} from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

import { StatusBadgeWidget } from '@/components/dashboard/widgets/StatusBadge';
import useDepartment from '../departments/hooks/useDepartment';
import { MedicalServiceRecord } from '@/lib/services/services/fetch-service.service';
import { ServiceInput } from '@/lib/services/services/create-service.service';
import { ServiceFormModal } from './_components/ServiceFormModal';
import useService from './hooks/useService';

// ─── Icon map ─────────────────────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  heart: <Heart className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
  zap: <Zap className="h-5 w-5" />,
};

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function ServiceCardSkeleton() {
  return (
    <div className="border-border bg-card animate-pulse rounded-xl border p-5">
      <div className="flex items-start gap-4">
        <div className="bg-muted h-12 w-12 shrink-0 rounded-xl" />
        <div className="flex-1 space-y-3">
          <div className="bg-muted h-4 w-2/3 rounded-md" />
          <div className="bg-muted h-3 w-1/3 rounded-md" />
          <div className="border-border mt-3 flex gap-4 border-t pt-3">
            <div className="bg-muted h-3 w-16 rounded-md" />
            <div className="bg-muted h-3 w-16 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyState({ onAdd }: { onAdd: () => void }) {
  const t = useTranslations('dashboard.services');
  return (
    <div className="border-border flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
      <Sparkles className="text-muted-foreground/40 mb-3 h-10 w-10" />
      <p className="text-muted-foreground text-sm font-medium">{t('empty')}</p>
      <button
        onClick={onAdd}
        className="bg-primary text-primary-foreground hover:bg-primary/90 mt-4 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
      >
        {t('addService')}
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ServicesPage() {
  const t = useTranslations('dashboard.services');
  const locale = useLocale();

  const {
    services,
    isLoading,
    createService,
    isCreating,
    updateService,
    isUpdating,
    deleteService,
    isDeleting,
  } = useService();

  const { getDepartmentById } = useDepartment();

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] =
    useState<MedicalServiceRecord | null>(null);

  // ── handlers ────────────────────────────────────────────────────────────────
  const handleAdd = () => {
    setEditingService(null);
    setShowForm(true);
  };

  const handleEdit = (service: MedicalServiceRecord) => {
    setEditingService(service);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      locale === 'ar'
        ? 'هل أنت متأكد من حذف هذه الخدمة؟'
        : 'Are you sure you want to delete this service?',
    );
    if (confirmed) deleteService(id);
  };

  const handleSave = (data: ServiceInput, id?: string) => {
    if (id) {
      updateService({ id, data });
    } else {
      createService(data);
    }
    setShowForm(false);
    setEditingService(null);
  };

  const isSaving = isCreating || isUpdating;

  // ── render ───────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {t('count', { count: services.length })}
        </p>
        <button
          onClick={handleAdd}
          disabled={isLoading}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          {t('addService')}
        </button>
      </div>

      {/* Modal */}
      {showForm && (
        <ServiceFormModal
          service={editingService}
          onClose={() => {
            setShowForm(false);
            setEditingService(null);
          }}
          onSave={handleSave}
          isSaving={isSaving}
        />
      )}

      {/* Loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <ServiceCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && services.length === 0 && <EmptyState onAdd={handleAdd} />}

      {/* Cards grid */}
      {!isLoading && services.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((service) => {
            const dept = service.departmentId
              ? getDepartmentById(service.departmentId)
              : null;

            return (
              <div
                key={service.id}
                className="group border-border bg-card rounded-xl border p-5 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="bg-primary/10 text-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                    {iconMap[service.icon ?? 'sparkles'] ?? (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-foreground truncate text-sm font-semibold">
                          {service.name}
                        </h3>
                        {/* Department badge */}
                        <span className="text-muted-foreground mt-0.5 inline-flex items-center gap-1 text-xs">
                          <Building2 className="h-3 w-3" />
                          {dept?.name ?? '—'}
                        </span>
                      </div>
                      <StatusBadgeWidget
                        status={service.is_active ? 'active' : 'inactive'}
                      />
                    </div>

                    {/* Footer row */}
                    <div className="border-border text-muted-foreground mt-3 flex items-center gap-4 border-t pt-3 text-xs">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3.5 w-3.5" />
                        <span className="text-foreground font-semibold">
                          {service.price} EGP
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{service.duration_minutes} min</span>
                      </div>

                      {/* Action buttons — appear on hover */}
                      <div className="ml-auto flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          onClick={() => handleEdit(service)}
                          disabled={isDeleting}
                          className="text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-lg p-1.5 transition-colors disabled:pointer-events-none disabled:opacity-40"
                          aria-label="edit"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          disabled={isDeleting}
                          className="text-muted-foreground rounded-lg p-1.5 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:pointer-events-none disabled:opacity-40"
                          aria-label="delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
