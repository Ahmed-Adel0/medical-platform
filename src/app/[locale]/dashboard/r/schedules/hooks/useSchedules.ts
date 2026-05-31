'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  fetchAllSchedulesService,
  createScheduleService,
  updateScheduleService,
  deleteScheduleService,
  ScheduleInput,
} from '@/lib/services/schedules/schedules.service';

const QK = ['schedules'];

export function useSchedules() {
  const queryClient = useQueryClient();

  const { data: schedules = [], isLoading } = useQuery({
    queryKey: QK,
    queryFn: fetchAllSchedulesService,
    staleTime: 1000 * 60 * 5,
  });

  const createSchedule = useMutation({
    mutationFn: (input: ScheduleInput) => createScheduleService(input),
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success('تم إضافة الموعد بنجاح');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateSchedule = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: Partial<ScheduleInput>;
    }) => updateScheduleService(id, input),
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success('تم تحديث الموعد');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteSchedule = useMutation({
    mutationFn: (id: string) => deleteScheduleService(id),
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      toast.success('تم حذف الموعد');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return {
    schedules,
    isLoading,
    createSchedule: createSchedule.mutateAsync,
    updateSchedule: updateSchedule.mutateAsync,
    deleteSchedule: deleteSchedule.mutate,
    isCreating: createSchedule.isPending,
    isUpdating: updateSchedule.isPending,
    isDeleting: deleteSchedule.isPending,
  };
}
