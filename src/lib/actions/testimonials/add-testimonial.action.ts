import { SupabaseClient } from '@supabase/supabase-js';
import {
  AddTestimonialPayload,
  Testimonial,
} from '@/lib/types/testimonials/testimonials';

export const addTestimonialAction = async (
  client: SupabaseClient,
  payload: AddTestimonialPayload,
): Promise<Testimonial> => {
  const { data, error } = await client
    .from('Testimonials')
    .insert([payload])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data as Testimonial;
};
