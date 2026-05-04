'use client';

import { addTestimonial } from '@/lib/actions/add-testimonial.action';
import { supabaseBrowser } from '@/lib/api/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useAddTestimonial = () => {
  // Provider
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: (data: { name: string; rating: number; message: string }) =>
      addTestimonial(supabaseBrowser, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
         toast.success('success');
    },

    onError: (error: unknown) => {
      if (error instanceof Error) {
        console.error(error.message);
      }
    },
  });
  return {
    addreview: mutate,
    isPending,
    error: error instanceof Error ? error : null,
  };
};
