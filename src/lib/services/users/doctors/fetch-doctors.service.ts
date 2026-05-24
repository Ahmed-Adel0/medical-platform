'use server'

import { createClient } from '@/lib/api/server';
import { DoctorUser } from '@/lib/schema/users/user.schema';

export async function fetchDoctorsWithServices(): Promise<DoctorUser[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles')
        .select('*, doctors (*)')
        .eq('role', 'DOCTOR');

    if (error) {
        console.error("Error:", error.message);
        return [];
    }

    return (data || []).map((p: any) => ({
        id: p.id,
        username: p.username,
        email: p.email,
        status: p.status,
        createdAt: new Date(p.created_at),
        imgUrl: p.img_url,
        role: 'DOCTOR' as const,
        doctorProfile: {
            licenseNumber: p.doctors?.license_number || 'N/A',
            specialties: p.doctors?.specialties || [],
            experienceYears: p.doctors?.experience_years || 0,
        }
    })) as DoctorUser[];
}