import React from 'react';
import { getTestimonials } from '../../testimonial/_hook/get-testimonials';
import { createClient } from '@/lib/api/server';

export default async function Testimonials() {
  const supabase = await createClient();

  const result = await getTestimonials(supabase);
  console.log(result)
  return <div></div>;
}
