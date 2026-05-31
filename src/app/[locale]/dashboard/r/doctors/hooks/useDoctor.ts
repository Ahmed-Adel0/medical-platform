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

    // create
    const createDoctorMutation = useMutation({
        mutationFn: async (data: DoctorUser) => {
            const result = await createDoctorService(data);
            if (!result.success) throw new Error(result.error);
            return result;
        },
        onSuccess: () => {
            toast.success('تم إضافة الطبيب بنجاح!');
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
        },
        onError: (error: any) => {
            toast.error(error.message || 'حدث خطأ أثناء الإضافة');
        }
    });

    // read
    const { data: doctors = [], isLoading: isLoadingDoctors } = useQuery({
        queryKey: DOCTORS_QUERY_KEY,
        queryFn: () => fetchDoctorsWithServices(),
    });

    // update
    const updateDoctorMutation = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<DoctorUser> }) => {
            const result = await updateDoctorById(id, data);
            if (!result.success) throw new Error(result.error);
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
            toast.success('تم التحديث بنجاح');
        },
        onError: (error: any) => toast.error(error.message)
    });

    // delete
    const deleteDoctorMutation = useMutation({
        mutationFn: async (id: string) => {
            const result = await deleteDoctorById(id);
            if (!result.success) throw new Error(result.error);
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
            toast.success('تم الحذف بنجاح');
        },
        onError: (error: any) => toast.error(error.message)
    });

    return {
        doctors,
        deleteDoctor: deleteDoctorMutation.mutate,
        updateDoctor: updateDoctorMutation.mutate,
        createDoctor: createDoctorMutation.mutate,
        isLoading: isLoadingDoctors,
        isMutating: createDoctorMutation.isPending || updateDoctorMutation.isPending || deleteDoctorMutation.isPending
    };
}

export default useDoctor;