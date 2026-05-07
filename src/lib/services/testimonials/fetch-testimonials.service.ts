import { SupabaseClient } from '@supabase/supabase-js';
import { Testimonial } from '@/lib/types/testimonials/testimonials';

export async function fetchTestimonialsService(client: SupabaseClient) {
  const { data, error } = await client
    .from('Testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  return {
    data,
    error,
  };
}
