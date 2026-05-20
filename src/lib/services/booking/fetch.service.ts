import { SupabaseClient } from '@supabase/supabase-js';

export interface MedicalServiceRecord {
    id: string;
    name_en: string;
    name_ar: string;
    price: number;
    duration_minutes: number;
    is_active: boolean;
    created_at: string;
    [key: string]: any;
}

export async function fetchServices(client: SupabaseClient): Promise<MedicalServiceRecord[]> {
    const { data, error } = await client
        .from('medical_services')
        .select('*')
        .eq('is_active', true);
    if (error) {
        console.error("Error fetching medical services:", error.message);
        return [];
    }

    return (data as MedicalServiceRecord[]) || [];
}