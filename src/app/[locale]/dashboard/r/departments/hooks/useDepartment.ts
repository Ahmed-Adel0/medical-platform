import { Department } from '@/lib/schema/departments/departments.schema';
import { fetchDepartments } from '@/lib/services/departments/fetch-departments.service';
import { createDepartment as createAction } from '@/lib/services/departments/create-department.service';
import { updateDepartment as updateAction } from '@/lib/services/departments/update-department.service';
import { deleteDepartment as deleteAction } from '@/lib/services/departments/delete-department.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function useDepartment() {
    const queryClient = useQueryClient();

    const { data: departments = [], isLoading: isLoadingDepartments } = useQuery({
        queryKey: ['departments'],
        queryFn: () => fetchDepartments(),
        staleTime: 1000 * 60 * 5,
    });

    const getDepartmentById = (id: string) => {
        return departments.find((d) => d.id === id);
    };

    const createDepartment = useMutation({
        mutationFn: async (data: Department) => {
            const result = await createAction(data);
            if (!result.success) throw new Error(result.error);
        },
        onSuccess: () => {
            toast.success('تمت إضافة العيادة بنجاح');
            queryClient.invalidateQueries({ queryKey: ['departments'] });
        },
        onError: (e: Error) => toast.error(e.message)
    });

    const updateDepartment = useMutation({
        mutationFn: async (payload: Department & { id: string }) => {
            const { id, ...data } = payload;
            const cleanData = {
                name: data.name,
                address: data.address,
                manager_name: (data as any).manager_name || (data as any).managerName,
                is_active: data.is_active,
            };
            const result = await updateAction(id, cleanData);
            if (!result.success) throw new Error(result.error);
        },
        onSuccess: () => {
            toast.success('تم تحديث بيانات العيادة');
            queryClient.invalidateQueries({ queryKey: ['departments'] });
        },
        onError: (e: Error) => toast.error(e.message)
    });

    const deleteDepartment = useMutation({
        mutationFn: async (id: string) => {
            const result = await deleteAction(id);
            if (!result.success) throw new Error(result.error);
        },
        onSuccess: () => {
            toast.success('تم حذف العيادة');
            queryClient.invalidateQueries({ queryKey: ['departments'] });
        },
        onError: (e: Error) => toast.error(e.message)
    });

    return {
        departments,
        getDepartmentById,
        createDepartment: createDepartment.mutate,
        updateDepartment: updateDepartment.mutate,
        deleteDepartment: deleteDepartment.mutate,
        isLoading: isLoadingDepartments,
    };
}