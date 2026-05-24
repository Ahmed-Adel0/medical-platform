import { supabaseBrowser } from '@/lib/api/client';

export interface MedicalServiceRecord {
    id: string;
    name: string;
    price: number;
    duration_minutes: number;
    is_active: boolean;
    created_at: string;
    [key: string]: any;
}

export async function fetchServices(isActive: boolean | null): Promise<MedicalServiceRecord[]> {

    let query = supabaseBrowser
        .from('services')
        .select('*');
    if (isActive === true) {
        query = query.eq('is_active', true);
    }
    const { data, error } = await query;

    if (error) {
        console.error("Error fetching medical services:", error.message);
        return [];
    }

    return (data as MedicalServiceRecord[]) || [];
}