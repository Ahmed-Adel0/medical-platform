import { SupabaseClient } from '@supabase/supabase-js';
import { ApiResult, Testimonial } from '@/lib/types/testimonials/testimonials';
import { fetchTestimonialsService } from '@/lib/services/fetch-all-testimonials.service';

export const getTestimonials = async (
  client: SupabaseClient,
): Promise<ApiResult<Testimonial[]>> => {
  try {
    const result = await fetchTestimonialsService(client);

    if (result.error) {
      return {
        error: new Error(result.error.message),
        data: null,
      };
    }

    return {
      error: null,
      data: result.data ?? [],
    };
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error
          : new Error('Failed to fetch testimonials'),
      data: null,
    };
  }
};
