'use client';

import { addTestimonial } from '@/lib/actions/add-testimonial.action';
import { supabaseBrowser } from '@/lib/api/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useAddTestimonial = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { name: string; rating: number; message: string }) =>
      addTestimonial(supabaseBrowser, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },

    onError: (error: unknown) => {
      if (error instanceof Error) {
        console.error(error.message);
      }
    },
  });
};
