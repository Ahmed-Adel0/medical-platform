'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { AddTestimonialPayload } from '@/lib/types/testimonials/testimonials';
import { fetchTestimonialsService } from '@/lib/services/testimonials/fetch-testimonials.service';
import { createTestimonialService } from '@/lib/services/testimonials/create-testimonials.service';
import { deleteTestimonialService } from '@/lib/services/testimonials/delete-testimonials.service';

function useTestimonials() {
    const queryClient = useQueryClient();

    // create
    const createTestimonial = useMutation({
        mutationFn: (payload: AddTestimonialPayload) => createTestimonialService(payload),
        onSuccess: () => {
            toast.success('تمت إضافة الشهادة بنجاح');
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
        },
        onError: (error: Error) => toast.error(error.message),
    });

    // read
    const { data: testimonials = [], isLoading: isLoadingTestimonials } = useQuery({
        queryKey: ['testimonials'],
        queryFn: () => fetchTestimonialsService(),
    });

    // delete
    const deleteTestimonial = useMutation({
        mutationFn: (id: string) => deleteTestimonialService(id),
        onSuccess: () => {
            toast.success('تم حذف الشهادة');
            queryClient.invalidateQueries({ queryKey: ['testimonials'] });
        },
        onError: (error: Error) => toast.error(error.message),
    });

    return {
        testimonials,
        isLoading: isLoadingTestimonials,
        createTestimonial: createTestimonial.mutate,
        deleteTestimonial: deleteTestimonial.mutate,
    };
}

export default useTestimonials;