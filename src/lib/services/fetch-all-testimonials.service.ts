import { SupabaseClient } from '@supabase/supabase-js';
import { Testimonial } from '../types/testimonials/testimonials';

export const getTestimonials = async (
  client: SupabaseClient,
): Promise<Testimonial[]> => {
  const { data, error } = await client
    .from('Testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);

  return data as Testimonial[];
};
