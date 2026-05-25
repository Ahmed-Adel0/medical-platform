'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';

import { createService, ServiceInput } from '@/lib/services/services/create-service.service';
import { deleteService } from '@/lib/services/services/delete-service.service';
import { fetchServices } from '@/lib/services/services/fetch-service.service';
import { updateService } from '@/lib/services/services/update-service.service';

export default function useService() {
    const queryClient = useQueryClient();
    const t = useTranslations('dashboard.services');

    // ─── READ ───────────────────────────────────────────────────────────────────
    const { data: services = [], isLoading } = useQuery({
        queryKey: ['medical_services'],
        queryFn: () => fetchServices(null),
        staleTime: 1000 * 60 * 2,
    });

    // ─── CREATE ──────────────────────────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: ServiceInput) => createService(data),
        onSuccess: (result) => {
            if (!result.success) {
                toast.error(result.error ?? t('errorGeneric'));
                return;
            }
            toast.success(t('toastCreated'));
            queryClient.invalidateQueries({ queryKey: ['medical_services'] });
        },
        onError: () => toast.error(t('errorGeneric')),
    });

    // ─── UPDATE ──────────────────────────────────────────────────────────────────
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<ServiceInput> }) =>
            updateService(id, data),
        onSuccess: (result) => {
            if (!result.success) {
                toast.error(result.error ?? t('errorGeneric'));
                return;
            }
            toast.success(t('toastUpdated'));
            queryClient.invalidateQueries({ queryKey: ['medical_services'] });
        },
        onError: () => toast.error(t('errorGeneric')),
    });

    // ─── DELETE ──────────────────────────────────────────────────────────────────
    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteService(id),
        onSuccess: (result) => {
            if (!result.success) {
                toast.error(result.error ?? t('errorGeneric'));
                return;
            }
            toast.success(t('toastDeleted'));
            queryClient.invalidateQueries({ queryKey: ['medical_services'] });
        },
        onError: () => toast.error(t('errorGeneric')),
    });

    return {
        services,
        isLoading,

        createService: createMutation.mutate,
        isCreating: createMutation.isPending,

        updateService: updateMutation.mutate,
        isUpdating: updateMutation.isPending,

        deleteService: deleteMutation.mutate,
        isDeleting: deleteMutation.isPending,
    };
}