import { supabaseBrowser } from '@/lib/api/client'; // ← client مش server
import { createClient } from '@/lib/api/server';

export interface ServiceRecord {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  price: number | null;
  duration_minutes: number | null;
  is_active: boolean;
  departmentId: string | null;
  created_at: string;
  updated_at: string;
}

export async function fetchServices(isActive?: boolean) {
  let query = supabaseBrowser
    .from('services')
    .select('*')
    .order('created_at', { ascending: true });
  if (isActive === true) query = query.eq('is_active', true);
  const { data, error } = await query;
  if (error) {
    console.error(error.message);
    return [];
  }
  return data ?? [];
}

export async function fetchServiceById(id: string) {
  const { data, error } = await supabaseBrowser
    .from('services')
    .select('*')
    .eq('id', id)
    .single();
  if (error) {
    console.error(error.message);
    return null;
  }
  return data;
}

export interface MedicalServiceRecord {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  price: number | null;
  duration_minutes: number | null;
  is_active: boolean;
  departmentId: string | null;
  created_at: string;
  updated_at: string;
}
