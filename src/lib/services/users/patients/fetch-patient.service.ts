'use server'

import { createClient } from '@/lib/api/server';

export default async function fetchPatientsService() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles')
        .select('*, patients (*)')
        .eq('role', 'PATIENT');

    if (error) {
        console.error("Error:", error.message);
        return [];
    }

    return data.map((item) => ({
        id: item.id,
        username: item.username,
        email: item.email,
        status: item.status,
        createdAt: item.created_at,
        imgUrl: item.img_url,
        role: item.role,
        patientProfile: {
            phone: item.patients?.[0]?.phone || null,
            dateOfBirth: item.patients?.[0]?.date_of_birth || null,
            bloodType: item.patients?.[0]?.blood_type || null,
        },
    }));
}