'use server'

import { createClient } from '@/lib/api/server';
import { supabaseAdmin } from '@/lib/api/admin';

export default async function fetchPatientsService() {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    // Verify requesting user is an admin or receptionist
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    const allowedRoles = ['ADMIN', 'RECEPTIONIST'];
    if (!profile || !allowedRoles.includes(profile.role)) {
        console.error("Unauthorized patients fetch attempt by:", user.id);
        return [];
    }

    const { data, error } = await supabaseAdmin
        .from('profiles')
        .select('*, patients (*)')
        .eq('role', 'PATIENT');

    if (error) {
        console.error("Error:", error.message);
        return [];
    }

    return (data || []).map((item) => ({
        id: item.id,
        username: item.username,
        fullName: item.full_name ?? null,
        email: item.email,
        status: item.status,
        createdAt: item.created_at,
        imgUrl: item.img_url,
        role: item.role,
        patientProfile: {
            phone: item.patients?.[0]?.phone || null,
            dateOfBirth: item.patients?.[0]?.date_of_birth || null,
        },
    }));
}