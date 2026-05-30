import { SupabaseClient } from '@supabase/supabase-js';
import { TestimonialFormFields } from '@/lib/schema/testimonials/testimonial.schema';

export const addTestimonialAction = async (
  supabase: SupabaseClient,
  data: TestimonialFormFields
): Promise<void> => {
  const { error } = await supabase.from('testimonials').insert([
    {
      name: data.name,
      rating: data.rating,
      message: data.message,
      status: data.status || 'PENDING',
    },
  ]);

  if (error) {
    throw new Error(error.message);
  }
};
