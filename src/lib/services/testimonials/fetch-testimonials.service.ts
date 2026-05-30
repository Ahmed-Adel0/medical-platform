import { SupabaseClient } from '@supabase/supabase-js';

export async function fetchTestimonialsService(
  supabaseClient?: SupabaseClient,
) {
  let client: SupabaseClient | undefined = supabaseClient;

  if (!client) {
    // If we're running in the browser, a server-only client can't be created.
    if (typeof window !== 'undefined') {
      throw new Error(
        'fetchTestimonialsService requires a Supabase client when called from the browser',
      );
    }

    // Dynamically import server-only helper to avoid bundling it into client code.
    const mod = await import('@/lib/api/server');
    client = await mod.createClient();
  }

  const { data, error } = await client
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  return {
    data,
    error,
  };
}
