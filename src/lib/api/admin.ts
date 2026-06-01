// lib/api/admin.ts
import { createClient } from '@supabase/supabase-js';

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

console.log(
  'SERVICE_ROLE_KEY exists:',
  !!process.env.SUPABASE_SERVICE_ROLE_KEY
);

console.log(
  'SERVICE_ROLE_KEY prefix:',
  process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 20)
);