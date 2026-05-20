import { SupabaseClient } from '@supabase/supabase-js';

export interface DoctorWithServices {
    id: string;
    specialty: string;
    license_number: string;
    experience_years: number;
    bio: string;
    profiles: {
        username: string;
        email: string;
        avatar_url?: string | null;
    } | null;
    doctor_services: {
        medical_services: {
            id: string;
            name_ar: string;
            name_en: string;
            price: number;
        } | null;
    }[];
}

export async function fetchDoctorsWithServices(client: SupabaseClient): Promise<DoctorWithServices[]> {
    const { data, error } = await client
        .from('doctors')
        .select(`*`);

    if (error) {
        console.error("Error fetching doctors with services:", error.message);
        return [];
    }

    return (data as unknown as DoctorWithServices[]) || [];
}