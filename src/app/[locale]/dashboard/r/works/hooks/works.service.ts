import { SupabaseClient } from '@supabase/supabase-js';
import {
  CreateWorkPayload,
  Work,
  WorkCategory,
  WorkType,
  WORK_CATEGORIES,
} from '@/lib/schema/works/works.types';

const BUCKET = 'works-images';

export async function fetchWorksService(
  client: SupabaseClient,
): Promise<Work[]> {
  const { data, error } = await client
    .from('works')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createWorkService(
  client: SupabaseClient,
  payload: CreateWorkPayload,
): Promise<Work> {
  const { data, error } = await client
    .from('works')
    .insert([payload])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteWorkService(
  client: SupabaseClient,
  id: string,
): Promise<void> {
  const { error } = await client.from('works').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function updateWorkService(
  client: SupabaseClient,
  id: string,
  payload: Partial<CreateWorkPayload>,
): Promise<Work> {
  const { data, error } = await client
    .from('works')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function uploadWorkImageService(
  client: SupabaseClient,
  file: File,
  folder: 'single' | 'before' | 'after',
): Promise<string> {
  const ext = file.name.split('.').pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await client.storage
    .from(BUCKET)
    .upload(fileName, file, { cacheControl: '3600', upsert: false });

  if (error) throw new Error(error.message);

  const { data } = client.storage.from(BUCKET).getPublicUrl(fileName);
  return data.publicUrl;
}

export async function deleteWorkImageService(
  client: SupabaseClient,
  url: string,
): Promise<void> {
  const path = url.split(`${BUCKET}/`)[1];
  if (!path) return;
  await client.storage.from(BUCKET).remove([path]);
}
