'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabaseBrowser } from '@/lib/api/client';
import {
  fetchWorksService,
  createWorkService,
  deleteWorkService,
  updateWorkService,
  uploadWorkImageService,
  deleteWorkImageService,
} from './works.service';
import {
  CreateWorkPayload,
  Work,
  WorkCategory,
  WorkType,
  WORK_CATEGORIES,
} from '@/lib/schema/works/works.types';

const QK = ['works'];

export function useWorks() {
  const queryClient = useQueryClient();

  const { data: works = [], isLoading } = useQuery({
    queryKey: QK,
    queryFn: () => fetchWorksService(supabaseBrowser),
  });

  const createWork = useMutation({
    mutationFn: (payload: CreateWorkPayload) =>
      createWorkService(supabaseBrowser, payload),
    onSuccess: () => {
      toast.success('تم إضافة العمل بنجاح');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteWork = useMutation({
    mutationFn: (id: string) => deleteWorkService(supabaseBrowser, id),
    onSuccess: () => {
      toast.success('تم حذف العمل');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateWork = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<CreateWorkPayload>;
    }) => updateWorkService(supabaseBrowser, id, payload),
    onSuccess: () => {
      toast.success('تم تحديث العمل');
      queryClient.invalidateQueries({ queryKey: QK });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const uploadImage = useMutation({
    mutationFn: ({
      file,
      folder,
    }: {
      file: File;
      folder: 'single' | 'before' | 'after';
    }) => uploadWorkImageService(supabaseBrowser, file, folder),
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteImage = useMutation({
    mutationFn: (url: string) => deleteWorkImageService(supabaseBrowser, url),
  });

  return {
    works,
    isLoading,
    createWork: createWork.mutateAsync,
    deleteWork: deleteWork.mutate,
    updateWork: updateWork.mutateAsync,
    uploadImage: uploadImage.mutateAsync,
    deleteImage: deleteImage.mutate,
    isCreating: createWork.isPending,
    isDeleting: deleteWork.isPending,
    isUpdating: updateWork.isPending,
    isUploading: uploadImage.isPending,
  };
}
