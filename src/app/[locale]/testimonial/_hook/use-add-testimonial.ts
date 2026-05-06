'use client';

import { useRouter } from '@/i18n/navigation';
import { addTestimonial } from '@/lib/actions/add-testimonial.action';
import { supabaseBrowser } from '@/lib/api/client';
import { TestimonialFormFields } from '@/lib/schema/testimonial.schema';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

export const useAddTestimonial = () => {
  // Translation
  const t = useTranslations('testimonials');

  // Provider
  const queryClient = useQueryClient();

  // Navigation
  const router = useRouter();

  const { mutate, isPending, error } = useMutation({
    mutationFn: (data: TestimonialFormFields) =>
      addTestimonial(supabaseBrowser, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      router.push('/');
      toast.success(t('testimonial-sucess'));
    },

    onError: () => {
      toast.error(t('testimonial-error'));
    },
  });
  return {
    addreview: mutate,
    isPending,
    error: error instanceof Error ? error : null,
  };
};
