'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteDoctorById } from '@/lib/services/users/doctors/delete-doctor.service';
import { updateDoctorById } from '@/lib/services/users/doctors/update-doctor.service';
import { DoctorUser } from '@/lib/schema/users/user.schema';
import { createDoctorService } from '@/lib/services/users/doctors/create-doctor.service';
import { fetchDoctorsWithServices } from '@/lib/services/users/doctors/fetch-doctors.service';

function useDoctor() {
    const queryClient = useQueryClient();
    const DOCTORS_QUERY_KEY = ['doctors'];

    // Read
    const { data: doctors = [], isLoading: isLoadingDoctors, refetch } = useQuery({
        queryKey: DOCTORS_QUERY_KEY,
        queryFn: () => fetchDoctorsWithServices(),
    });

    // Mutations
    const createDoctorMutation = useMutation({
        mutationFn: (data: DoctorUser) => createDoctorService(data),
        onSuccess: (result) => {
            if (!result.success) throw new Error(result.error);
            toast.success('تم إضافة الطبيب بنجاح!');
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
        },
        onError: (error: any) => toast.error(error.message || 'حدث خطأ أثناء الإضافة')
    });

    const updateDoctorMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<DoctorUser> }) => updateDoctorById(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
            toast.success('تم التحديث بنجاح');
        },
        onError: (error: any) => toast.error(error.message)
    });

    const deleteDoctorMutation = useMutation({
        mutationFn: (id: string) => deleteDoctorById(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
            toast.success('تم الحذف بنجاح');
        },
        onError: (error: any) => toast.error(error.message)
    });

    return {
        doctors,
        // إرجاع الدوال الأصلية مع حالات الـ Loading لكل واحدة
        createDoctor: createDoctorMutation.mutate,
        isCreating: createDoctorMutation.isPending,

        updateDoctor: updateDoctorMutation.mutate,
        isUpdating: updateDoctorMutation.isPending,

        deleteDoctor: deleteDoctorMutation.mutate,
        isDeleting: deleteDoctorMutation.isPending,

        isLoading: isLoadingDoctors,
        refetchDoctors: refetch
    };
}

export default useDoctor;