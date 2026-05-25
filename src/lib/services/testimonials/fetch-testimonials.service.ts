'use server'
import { createClient } from '@/lib/api/server';

export async function fetchTestimonialsService() {
  const client = await createClient()

  const { data, error } = await client
    .from('Testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  return {
    data,
    error,
  };
}